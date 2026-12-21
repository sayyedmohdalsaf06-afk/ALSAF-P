type Point = { x: number; y: number };

function shard(a: Point, b: Point, c: Point) {
  const path = new Path2D();
  path.moveTo(a.x, a.y);
  path.lineTo(b.x, b.y);
  path.lineTo(c.x, c.y);
  path.closePath();
  return {
    path, x: (a.x+b.x+c.x)/3, y: (a.y+b.y+c.y)/3,
    depth: Math.random(), spin: Math.random()*2-1,
    tileX: 0, tileY: 0, lift: 0, dx: 0, dy: 0, targetX: 0, targetY: 0, release: 0
  };
}

// Shared corners let the facets fit back together without changing their shape.
function mesh(width: number, height: number) {
  const size = Math.max(12, width / 19);
  const pieces: ReturnType<typeof shard>[] = [];
  const row = (y: number) => Array.from({length: Math.ceil(width/size)+3}, (_, i) => ({
    x: (i-1 + .68*(Math.random()-.5))*size,
    y: y + .68*(Math.random()-.5)*size
  }));
  let top = row(-size);
  for (let y=0; y<height+2*size; y+=size) {
    const bottom = row(y);
    for (let i=1; i<top.length; i++) {
      const corners = [top[i-1], top[i], bottom[i], bottom[i-1]];
      if (Math.random()<.5) corners.push(corners.shift()!);
      const [a,b,c,d] = corners;
      pieces.push(shard(a,b,c), shard(c,d,a));
    }
    top = bottom;
  }
  return pieces;
}

export function attachParticles(frame: HTMLElement, photo: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const texture = document.createElement("canvas");
  const source = texture.getContext("2d");
  if (!source) return;
  const atlas = document.createElement("canvas");
  const tiles = atlas.getContext("2d");
  if (!tiles) return;
  let tile = 0, half = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let pieces: ReturnType<typeof mesh> = [];
  const returnDuration = 1150; // Includes the eased tail below the visible displacement threshold.
  const active = new Set<(typeof pieces)[number]>();
  let previousTime = 0;
  let previous: Point | undefined;
  let animation = 0, last = 0, width = 0, height = 0, radius = 0;

  function restore() {
    cancelAnimationFrame(animation);
    animation = 0;
    previous = undefined;
    active.clear();
    canvas.remove();
    photo.style.removeProperty("opacity");
  }

  function render() {
    const now = performance.now();
    if (reduced.matches) return restore();
    const dt = Math.max(1, Math.min(100, now-last));
    last = now;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(texture, 0, 0, width, height);
    ctx.globalCompositeOperation = "destination-out";
    for (const p of active) {
      const returning = now > p.release;
      // A finite eased return avoids a long tail of barely moving pieces.
      const remaining = Math.max(0, returnDuration - (now - p.release));
      const ease = returning
        ? 1 - (remaining / Math.min(returnDuration, remaining + dt)) ** 2
        : 1 - Math.exp(-dt / 42);
      p.dx += ((returning ? 0 : p.targetX)-p.dx)*ease;
      p.dy += ((returning ? 0 : p.targetY)-p.dy)*ease;
      const distance = Math.hypot(p.dx,p.dy);
      if (returning && distance < .75) {
        p.dx = p.dy = 0;
        active.delete(p);
        continue;
      }
      p.lift = Math.min(1, distance/(radius*.55));
      ctx.globalAlpha = Math.min(1, distance/7);
      ctx.fill(p.path);
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    if (!active.size) return restore();

    for (const p of active) {
      const lift = p.lift;
      const scale = 1 - lift*(.12+.42*p.depth);
      ctx.save();
      ctx.translate(p.x+p.dx, p.y+p.dy);
      ctx.rotate(p.spin*lift*1.7);
      ctx.transform(scale * Math.cos(lift * p.spin * 1.15), .18 * lift * p.spin, 0, scale + .16 * lift, 0, 0);
      ctx.globalAlpha = Math.min(1, lift * radius * .55 / 7);
      ctx.drawImage(atlas, p.tileX, p.tileY, tile, tile, -half, -half, half*2, half*2);
      const glint = (.5 + .5 * Math.cos(now * .008 + p.x * .04 + p.spin * 4)) ** 6;
      if (glint * lift > .05) {
        ctx.translate(-p.x, -p.y);
        ctx.globalAlpha = glint * lift * .19;
        ctx.fillStyle = "white";
        ctx.fill(p.path);
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    if (photo.style.opacity !== "0") photo.style.opacity = "0";
    animation = requestAnimationFrame(render);
  }

  const prepare = (box: DOMRectReadOnly) => {
    if (pieces.length || reduced.matches || !photo.naturalWidth || !box.width) return;
    width = box.width;
    height = box.height;
    radius = Math.min(102, width*.21);

    const density = Math.min(1.5, devicePixelRatio);
    canvas.width = Math.round(width*density);
    canvas.height = Math.round(height*density);
    ctx.scale(canvas.width/width,canvas.height/height);
    // Sample the silhouette once so empty space never produces outlines.
    texture.width = canvas.width;
    texture.height = canvas.height;
    source.drawImage(photo, 0, 0, texture.width, texture.height);
    const pixels = source.getImageData(0, 0, texture.width, texture.height).data;
    pieces = mesh(width,height).filter(p => {
      const x = Math.floor(p.x*texture.width/width);
      const y = Math.floor(p.y*texture.height/height);
      return x >= 0 && x < texture.width && pixels[4*(y*texture.width+x)+3] > 50;
    });
    // Bake clipping, silver edges and depth into reusable sprites once per size.
    half = Math.max(12, width / 19) * 1.6 + 4;
    tile = Math.ceil(half * 2 * density);
    const columns = Math.ceil(Math.sqrt(pieces.length));
    atlas.width = atlas.height = columns * tile;
    pieces.forEach((p, i) => {
      p.tileX = (i % columns) * tile;
      p.tileY = Math.floor(i / columns) * tile;
      tiles.save();
      const ratio = tile / (half * 2);
      tiles.translate(p.tileX + tile/2, p.tileY + tile/2);
      tiles.scale(ratio, ratio);
      tiles.translate(-p.x, -p.y);
      tiles.save();
      tiles.translate(1, 2);
      tiles.fillStyle = "rgba(0,0,0,.13)";
      tiles.fill(p.path);
      tiles.restore();
      tiles.clip(p.path);
      tiles.drawImage(texture, 0, 0, width, height);
      tiles.strokeStyle = "rgba(255,255,255,.22)";
      tiles.lineWidth = 1.2;
      tiles.stroke(p.path);
      tiles.restore();
    });
  }

  // Prepare after layout, before the first interaction.
  const warm = () => prepare(frame.getBoundingClientRect());
  photo.addEventListener("load", warm, { once: true });
  new ResizeObserver(() => {
    restore();
    pieces = [];
    warm();
  }).observe(frame);
  frame.addEventListener("pointerleave", () => { previous = undefined; });
  frame.addEventListener("pointermove", event => {
    if (event.pointerType === "touch" || reduced.matches || !photo.naturalWidth) return;
    const box = frame.getBoundingClientRect();
    if (!animation) {
      prepare(box);
      if (!pieces.length) return;
      frame.append(canvas);
      last = performance.now() - 16;
      animation = requestAnimationFrame(render);
    }
    // Sweep the entire segment so even fast passes leave a continuous trail.
    const cursor = {x:event.clientX-box.left, y:event.clientY-box.top};
    const start = previous ?? cursor;
    previous = cursor;
    const vx = cursor.x-start.x, vy = cursor.y-start.y;
    const length = vx*vx+vy*vy;
    const now = performance.now();
    const speed = Math.sqrt(length) / Math.max(4, now - previousTime);
    previousTime = now;
    const strength = .66 + .82 * Math.min(1, speed / .65);
    for (const p of pieces) {
      const t = Math.min(1, Math.max(0, ((p.x-start.x)*vx+(p.y-start.y)*vy)/(length || 1)));
      const x = p.x-start.x-t*vx, y = p.y-start.y-t*vy;
      const distance = Math.hypot(x,y);
      if (distance >= radius) continue;
      const weight = (1-distance/radius)**1.35;
      const force = radius * strength * weight * (.68+.78*p.depth);
      if (force < 2) continue;
      // Keep the strongest impulse as the trailing edge passes over a shard.
      if (now < p.release && force < Math.hypot(p.targetX,p.targetY)*.85) continue;
      const angle = Math.atan2(y,x) + .65 + p.spin*.65;
      p.targetX = force*(Math.cos(angle)*.76 + .38*Math.tanh(vx/9));
      p.targetY = force*(Math.sin(angle)*.76 - .48 + .25*Math.tanh(vy/9));
      p.release = now + 80 + p.depth*60;
      active.add(p);
    }
  });
}
