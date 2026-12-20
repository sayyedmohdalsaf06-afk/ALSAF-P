# Software Engineering practical revision

**Dr. D. Y. Patil School of Science and Technology · S. E. CSE · 2026–2027**

You will receive one practical and one written spot question, with no choice in either section. Draw your assigned diagram in StarUML or draw.io. Bring your lab journal.

[Practical questions](#practical-questions) · [Spot questions](#spot-questions) · [Reusable prompt](#reusable-prompt)

Try drawing each model from its heading first. Then compare the actors, arrows and conditions with the worked example. The examples make reasonable assumptions where the question leaves a rule open. The Mermaid sketches are visual guides. Use the standard shapes described below for your final drawings.

## Practical questions

For questions 1–4, the sketches use labelled actor boxes and rounded shapes. In your UML editor, use stick figures and use case ovals.

### 1. Draw a use case diagram for a library management system

Draw a rectangle labelled **Library Management System**. Place the Member and Librarian outside it. Inside, draw an oval for each goal and connect it to the relevant actor with a solid line.

| Actor | Connected use cases |
|---|---|
| Member | Search catalogue, Reserve book, View loans, Pay fine |
| Librarian | Issue book, Accept return, Manage copies, Register member |

Draw dashed arrows from **Issue book** to **Check membership** and **Check copy availability**. Label both `«include»` because every issue requires these checks. Draw **Calculate fine → Accept return** with `«extend»` and the condition `[overdue]`. A member who returns a book on time skips this step.

```mermaid
flowchart LR
 A0["«actor» Member"]
 A1["«actor» Librarian"]
 subgraph SYS["Library Management System"]
 U0(["Search catalogue"])
 U1(["Reserve book"])
 U2(["View loans"])
 U3(["Pay fine"])
 U4(["Issue book"])
 U5(["Accept return"])
 U6(["Manage copies"])
 U7(["Register member"])
 U8(["Check membership"])
 U9(["Check copy availability"])
 U10(["Calculate fine"])
 U4 -. «include» .-> U8
 U4 -. «include» .-> U9
 U10 -. «extend» overdue .-> U5
 end
 A0 --- U0
 A0 --- U1
 A0 --- U2
 A0 --- U3
 A1 --- U4
 A1 --- U5
 A1 --- U6
 A1 --- U7
```

### 2. Draw a use case diagram for an ATM system

Place **Customer** on the left and **Bank Server** on the right of the ATM boundary. The bank is an external actor because it maintains the accounts.

| Actor | Connected use cases |
|---|---|
| Customer | Withdraw cash, Check balance, Transfer funds, Change PIN, Request receipt |
| Bank Server | Authenticate customer, Authorise withdrawal, Check balance, Transfer funds, Change PIN |

Assume one transaction per session. Each of the four banking operations includes **Authenticate customer**. Withdrawal also includes **Authorise withdrawal**. Draw a dashed `«extend»` arrow from **Request receipt** to **Withdraw cash** with `[receipt requested]`. The customer can complete a withdrawal without a receipt.

```mermaid
flowchart LR
 A0["«actor» Customer"]
 A1["«actor» Bank Server"]
 subgraph SYS["ATM"]
 U0(["Withdraw cash"])
 U1(["Check balance"])
 U2(["Transfer funds"])
 U3(["Change PIN"])
 U4(["Request receipt"])
 U5(["Authenticate customer"])
 U6(["Authorise withdrawal"])
 U0 -. «include» .-> U5
 U1 -. «include» .-> U5
 U2 -. «include» .-> U5
 U3 -. «include» .-> U5
 U0 -. «include» .-> U6
 U4 -. «extend» receipt requested .-> U0
 end
 A0 --- U0
 A0 --- U1
 A0 --- U2
 A0 --- U3
 A0 --- U4
 A1 --- U5
 A1 --- U6
 A1 --- U1
 A1 --- U2
 A1 --- U3
```

### 3. Draw a use case diagram for a student attendance system

Start with three actors outside **Student Attendance System**. Give each actor only the capabilities needed for their role.

| Actor | Connected use cases |
|---|---|
| Teacher | Mark attendance, Correct attendance, Generate class report |
| Student | View own attendance, Request correction |
| Administrator | Manage enrolments, Assign teachers, Generate class report |

Connect both Teacher and Administrator to the same report oval. **Mark attendance** includes **Load class list**. **Generate class report** includes **Calculate attendance percentage**. Point each `«include»` arrow towards the included action. A student can report a missing entry, but the teacher checks and corrects it. Keep these as separate goals.

```mermaid
flowchart LR
 A0["«actor» Teacher"]
 A1["«actor» Student"]
 A2["«actor» Administrator"]
 subgraph SYS["Student Attendance System"]
 U0(["Mark attendance"])
 U1(["Correct attendance"])
 U2(["Generate class report"])
 U3(["View own attendance"])
 U4(["Request correction"])
 U5(["Manage enrolments"])
 U6(["Assign teachers"])
 U7(["Load class list"])
 U8(["Calculate attendance percentage"])
 U0 -. «include» .-> U7
 U2 -. «include» .-> U8
 end
 A0 --- U0
 A0 --- U1
 A0 --- U2
 A1 --- U3
 A1 --- U4
 A2 --- U5
 A2 --- U6
 A2 --- U2
```

### 4. Draw a use case diagram for an online shopping website

Put the shopping functions inside **Online Shopping Website**. Place the customer, staff and external services outside.

| Actor | Connected use cases |
|---|---|
| Customer | Browse products, Manage cart, Checkout, Apply coupon, Track order |
| Administrator | Manage products, Update stock, Manage orders |
| Payment Gateway | Process payment |
| Courier Service | Update delivery status |

Assume all orders are prepaid. Draw `«include»` arrows from **Checkout** to **Validate address**, **Calculate total** and **Process payment**. Draw **Apply coupon → Checkout** as `«extend»` with `[coupon entered]`. If the website also accepts cash on delivery, online payment becomes conditional. The courier updates the status that the customer sees when tracking an order.

```mermaid
flowchart LR
 A0["«actor» Customer"]
 A1["«actor» Administrator"]
 A2["«actor» Payment Gateway"]
 A3["«actor» Courier Service"]
 subgraph SYS["Online Shopping Website"]
 U0(["Browse products"])
 U1(["Manage cart"])
 U2(["Checkout"])
 U3(["Apply coupon"])
 U4(["Track order"])
 U5(["Manage products"])
 U6(["Update stock"])
 U7(["Manage orders"])
 U8(["Process payment"])
 U9(["Update delivery status"])
 U10(["Validate address"])
 U11(["Calculate total"])
 U2 -. «include» .-> U10
 U2 -. «include» .-> U11
 U2 -. «include» .-> U8
 U3 -. «extend» coupon entered .-> U2
 end
 A0 --- U0
 A0 --- U1
 A0 --- U2
 A0 --- U3
 A0 --- U4
 A1 --- U5
 A1 --- U6
 A1 --- U7
 A2 --- U8
 A3 --- U9
```

### 5. Draw a class diagram for an ATM system

Use three compartments in each class box for its name, attributes and operations. Here, a minus sign means private and a plus sign means public.

```mermaid
classDiagram
class Customer {
  -String customerId
  -String name
  +selectAccount()
}
class Card {
  -String cardNumber
  -Date expiry
  +isValid()
}
class Account {
  -String accountNo
  -Decimal balance
  +debit(amount)
  +getBalance()
}
class ATM {
  -String atmId
  -Decimal cashAvailable
  +readCard()
  +dispenseCash(amount)
}
class Withdrawal {
  -String transactionId
  -Decimal amount
  -String status
  +execute()
  +reverse()
}
Customer "1" -- "0..*" Card : holds
Customer "1" -- "1..*" Account : owns
Card "0..*" -- "1..*" Account : accesses
ATM "1" -- "0..*" Withdrawal : handles
Account "1" -- "0..*" Withdrawal : records
ATM ..> Card : reads
```

This model assumes individual accounts. One card can access several accounts, but each withdrawal debits exactly one account. The ATM keeps track of the physical cash it can dispense. The account holds the customer's balance. These amounts can differ, so a withdrawal must check both.

### 6. Draw a class diagram for a library management system

Separate a book title from its physical copies. Two copies can share an ISBN while having different barcodes and borrowing histories.

```mermaid
classDiagram
class Book {
  -String isbn
  -String title
  -String author
  +findAvailableCopy()
}
class BookCopy {
  -String barcode
  -String status
  +markIssued()
  +markAvailable()
}
class Member {
  -String memberId
  -String name
  +canBorrow()
}
class Librarian {
  -String staffId
  +issueBook()
  +acceptReturn()
}
class Loan {
  -Date issueDate
  -Date dueDate
  -Date returnDate
  +closeLoan()
  +calculateFine()
}
Book "1" -- "0..*" BookCopy : describes
BookCopy "1" -- "0..*" Loan : history
Member "1" -- "0..*" Loan : borrows through
Librarian "1" -- "0..*" Loan : issues
```

Each loan links one member to one copy. A copy can appear in many past loans, but it can have only one active loan at a time. Add that rule as a note beside BookCopy. When the member returns the copy, the librarian closes the loan and updates availability.

### 7. Draw a sequence diagram for ATM cash withdrawal

Place the four lifelines from left to right as shown. Read messages from top to bottom. Use an **alt** frame to separate the possible outcomes.

```mermaid
sequenceDiagram
actor C as Customer
participant A as ATM
participant B as Bank
participant D as Cash dispenser
C->>A: Insert card and enter PIN
A->>B: Verify card and PIN
alt Invalid PIN
 B-->>A: Reject
 A-->>C: Show error
else Valid PIN
 B-->>A: Verified
 C->>A: Select withdrawal and enter amount
 A->>B: Request debit
 alt Debit approved
  B-->>A: Approved
  A->>D: Dispense amount
  D-->>C: Deliver cash
 else Insufficient funds
  B-->>A: Declined
  A-->>C: Show insufficient funds
 end
end
A-->>C: Return card
```

The dispenser receives a request only after approval. This example assumes the dispenser works. For a confirmed failure after debit with no cash delivered, add a message from the ATM to the bank requesting reversal.

### 8. Draw a sequence diagram for borrowing a library book

Use the student as the initiating actor. The librarian scans the membership card and the barcode of the specific copy.

```mermaid
sequenceDiagram
actor S as Student
actor L as Librarian
participant A as Library system
participant D as Database
S->>L: Present ID and book
L->>A: Submit member ID and barcode
A->>D: Check membership, loan limit and copy
D-->>A: Return eligibility and availability
alt Eligible and available
 A->>D: Save loan and mark copy issued together
 D-->>A: Confirm saved loan
 A-->>L: Display due date
 L-->>S: Hand over book and due date
else Check failed
 A-->>L: Explain refusal
 L-->>S: Explain what needs resolving
end
```

The librarian hands over the book after the loan is saved. Recording the loan and updating the copy together avoids a situation where another student sees the same copy as available.

### 9. Draw a sequence diagram for online railway ticket booking

A passenger may take time to pay. A temporary seat hold prevents another booking from taking the same seat during that period.

```mermaid
sequenceDiagram
actor P as Passenger
participant R as Reservation portal
participant I as Seat inventory
participant G as Payment gateway
P->>R: Enter route and date
R->>I: Find trains and seats
I-->>R: Available options
R-->>P: Show trains and fares
P->>R: Select train and enter passenger details
R->>I: Request seat hold
alt Seat held
 I-->>R: Hold ID
 R->>G: Request payment
 alt Payment successful
  G-->>R: Payment reference
  R->>I: Confirm held seat
  I-->>R: Booking confirmed with PNR
  R-->>P: Send e-ticket and PNR
 else Payment failed
  G-->>R: Declined
  R->>I: Release hold
  R-->>P: Offer retry
 end
else No seat
 I-->>R: Unavailable
 R-->>P: Suggest another train
end
```

Keep payment inside the successful hold branch. A payment reference identifies a payment. The PNR identifies the passenger reservation and appears after booking confirmation.

### 10. Draw a sequence diagram for adding a product to a shopping cart

Assume the shopper already has a cart. The cart service checks the total quantity, including units already in the cart.

```mermaid
sequenceDiagram
actor C as Customer
participant W as Website
participant S as Cart service
participant I as Inventory
participant D as Cart database
C->>W: Select product and quantity
W->>S: Add item to cart
S->>D: Find existing cart line
D-->>S: Current quantity or zero
S->>I: Check combined quantity and price
I-->>S: Stock and current price
alt Enough stock
 S->>D: Insert or update cart line
 D-->>S: Saved
 S-->>W: Updated cart and subtotal
 W-->>C: Display cart
else Too few units
 S-->>W: Available quantity
 W-->>C: Ask for a smaller quantity
end
```

If the cart already contains two units and the shopper adds three, the system checks whether five are available. In this model, adding an item does not reserve stock.

### 11. Draw an activity diagram for ATM cash withdrawal

In StarUML or draw.io, use a filled circle for the start, rounded rectangles for actions, diamonds for decisions and a bull's-eye for the end. Put conditions on the outgoing arrows.

```mermaid
flowchart TD
 S((Start)) --> A(Insert card and enter PIN) --> B{PIN valid?}
 B -->|No| X(Show error)
 B -->|Yes| C(Choose withdrawal and enter amount)
 C --> D{Funds, limits and ATM cash sufficient?}
 D -->|No| Y(Explain refusal)
 D -->|Yes| E(Debit account) --> F(Attempt to dispense cash)
 F --> G{Cash delivered?}
 G -->|Yes| H(Collect cash)
 G -->|Confirmed no cash| I(Request debit reversal)
 X --> J(Return card)
 Y --> J
 H --> J
 I --> J
 J --> K((End))
```

The two failure paths have different consequences. An invalid PIN stops the transaction before any money moves. A confirmed dispensing failure occurs after the debit, so the system must request a reversal. Use a merge diamond before the common return-card action in UML.

### 12. Draw an activity diagram for issuing a book to a student

Use two swimlanes if you want to show responsibility. The librarian scans and hands over the book. The library system checks eligibility and updates the records.

```mermaid
flowchart TD
 S((Start)) --> A(Scan student ID) --> B{Membership active?}
 B -->|No| X(Explain refusal)
 B -->|Yes| C{Below borrowing limit?}
 C -->|No| X
 C -->|Yes| D(Scan copy barcode) --> E{Copy available?}
 E -->|No| F(Offer another copy)
 E -->|Yes| G(Calculate due date)
 G --> H(Save loan and mark copy issued)
 H --> I(Hand over book with due date)
 X --> Z((End))
 F --> Z
 I --> Z
```

A valid student ID alone does not guarantee that a book can be issued. The student must have borrowing capacity and the selected copy must be available. Only the successful path changes the loan records.

### 13. Draw an activity diagram for placing an online food order

Assume the customer pays online after the restaurant confirms availability. This keeps the example simple when a dish is sold out.

```mermaid
flowchart TD
 S((Start)) --> A(Browse menu and add dishes)
 A --> B(Enter address and review total)
 B --> C(Submit order request)
 C --> D{Restaurant accepts?}
 D -->|No| E{Choose again?}
 E -->|Yes| A
 E -->|No| Z((End))
 D -->|Yes| F(Make payment) --> G{Payment successful?}
 G -->|No| H{Retry?}
 H -->|Yes| F
 H -->|No| I(Cancel request) --> Z
 G -->|Yes| J(Confirm order)
 J --> K(Prepare food) --> L(Collect and deliver order)
 L --> M(Record delivery) --> Z
```

The retry path goes back to payment for the same order. The customer does not need to rebuild the cart. If modelling preparation and rider assignment in parallel, place a fork after confirmation and a join before collection.

### 14. Draw a DFD for an online food ordering system

Use a **Level 1 data flow diagram** to show the four main processes. Draw external entities as rectangles, processes as numbered bubbles and data stores as parallel lines or open-ended rectangles. Every arrow should name the information moving between two points.

```mermaid
flowchart LR
 C[Customer] -->|Search criteria| A((1.0 Select food))
 D1[(D1 Menu)] -->|Dishes and prices| A
 A -->|Menu options| C
 C -->|Selected items| A
 A -->|Cart details| B((2.0 Place order))
 C -->|Delivery address| B
 B -->|Order record| D2[(D2 Orders)]
 B -->|Order ID and amount| P((3.0 Process payment))
 P -->|Payment request| G[Payment gateway]
 G -->|Payment result| P
 P -->|Payment reference and status| D3[(D3 Payments)]
 P -->|Paid or failed status| D2
 P -->|Payment result| C
 P -->|Paid order ID| F((4.0 Coordinate delivery))
 D2 -->|Order and address| F
 F -->|Kitchen ticket| R[Restaurant]
 R -->|Ready status| F
 F -->|Pickup and drop details| L[Delivery partner]
 L -->|Delivery update| F
 F -->|Delivery status| D2
 F -->|Tracking details| C
```

The diagram shows data rather than physical movement. Label the rider's response **Delivery update**, for example. A failed payment still produces a payment record, but only a paid order ID goes to delivery coordination.

### 15. Draw a state chart for an ATM withdrawal transaction

Model one transaction from card insertion until the session closes. Use rounded boxes for states and label the arrows with events or conditions.

```mermaid
stateDiagram-v2
 [*] --> Idle
 Idle --> Authenticating : card inserted
 Authenticating --> AwaitingAmount : PIN accepted
 Authenticating --> Declined : PIN rejected
 AwaitingAmount --> Authorising : amount submitted
 AwaitingAmount --> Cancelled : cancel pressed
 Authorising --> Declined : request rejected
 Authorising --> Dispensing : debit approved
 Dispensing --> Completed : cash delivered
 Dispensing --> Reversing : no cash dispensed
 Reversing --> Reversed : bank confirms reversal
 Completed --> ReturningCard
 Reversed --> ReturningCard
 Cancelled --> ReturningCard
 Declined --> ReturningCard
 ReturningCard --> [*] : card returned
```

**Dispensing** describes the transaction's current state. **Cash delivered** is an event that changes it to Completed. This example ends after one transaction. A model of the whole ATM would return to Idle to serve another customer.

## Spot questions

### 1. Explain the components of a use case diagram with an example

A use case diagram shows who interacts with a system and what each person or external system can do.

- **Actor** — A role outside the system, such as a librarian.
- **Use case** — An oval naming a goal, such as Issue book.
- **System boundary** — A labelled rectangle enclosing the functions the system provides.
- **Association** — A solid line connecting an actor to a use case.
- **Include** — A dashed arrow pointing to required, reusable behaviour.
- **Extend** — A dashed arrow from additional behaviour to the base use case under a condition.
- **Generalisation** — A hollow triangle points towards a more general actor or use case.

For example, issuing a book always includes checking membership. Calculating a fine extends the return process only when the book is overdue.

### 2. Explain the components of a sequence diagram with an example

A sequence diagram shows how participants exchange messages during one scenario. Read it from top to bottom to follow the order of events.

- **Participants** are the actors or objects involved, shown across the top.
- **Lifelines** are dashed vertical lines representing each participant over time.
- **Activation bars** are narrow rectangles showing when a participant is executing an operation.
- **Messages** are horizontal arrows carrying requests. Dashed return arrows can show replies.
- **Combined fragments** group related messages. Use `alt` for alternatives, `opt` for an optional step and `loop` for repetition.

For example, an ATM sends a withdrawal request to the bank. An `alt` frame shows two responses. Approval leads to cash dispensing, while rejection leads to an error message.

### 3. Explain the components of an activity diagram with an example

An activity diagram shows how work moves from one action to the next. It is useful when a process has decisions or tasks that can run together.

- A **filled circle** marks the initial node. A **bull's-eye** marks the activity final.
- **Rounded rectangles** represent actions, and control-flow arrows show their order.
- A **decision diamond** selects a path using conditions such as `[available]`. A **merge** brings alternative paths together.
- A **fork bar** starts parallel paths. A **join bar** waits for the required paths to finish.
- **Swimlanes** group actions by responsibility.

For example, after a food order is confirmed, the restaurant can prepare the meal while the service assigns a rider. Collection can begin once both tasks are complete.

### 4. Explain the components of a class diagram with an example

A class diagram describes the structure of a system. It shows what information objects hold, what they can do and how they relate to one another.

- **Class name** appears in the top compartment of a rectangle.
- **Attributes** in the middle compartment store information such as a book's title.
- **Operations** in the bottom compartment describe behaviour such as `markIssued()`.
- **Visibility** uses `+` for public, `-` for private and `#` for protected.
- **Relationships** include association, inheritance, aggregation and composition. A filled diamond marks the owner in composition.
- **Multiplicity** tells how many objects may participate, such as `1` or `0..*`.

For example, a member can have many loans. Each loan belongs to one member and records the due date for one physical book copy.

### 5. Explain the components of a data flow diagram with an example

A data flow diagram, or DFD, shows where information comes from, how the system processes it and where it goes.

- **External entity** — A rectangle representing a source or recipient of data, such as a customer.
- **Process** — A circle or rounded rectangle that transforms input into output, such as Calculate total.
- **Data flow** — A labelled arrow carrying information, such as Selected items.
- **Data store** — Parallel lines or an open-ended rectangle representing stored records, such as Orders.

For example, the customer submits item quantities. Calculate total reads menu prices and produces the order amount. The payment process sends that amount to the gateway and records its response. External entities access stored data through a process.

### 6. Explain the components of a state chart diagram with an example

A state chart shows how one object changes during its lifetime. Each change happens in response to an event or when an activity finishes.

- **Initial node** — A filled circle showing where the model begins.
- **State** — A rounded box describing a condition such as Awaiting payment.
- **Transition** — An arrow showing a change from one state to another.
- **Trigger** — The event that can cause the change.
- **Guard** — A condition in square brackets that must be true.
- **Effect** — An action written after a slash on the transition.
- **Final state** — A bull's-eye marking completion.

For example, a railway reservation moves from Held to Confirmed on `payment received [hold valid] / issue ticket`. If the hold expires first, the reservation moves to Expired.

## Reusable prompt

Copy the text below and replace the last line with any one practical or spot question.

```text
Help me revise Software Engineering as a second-year CSE student.
Use natural, clear English. Give a medium-length answer with short
sentences, accurate terminology and one concrete example. Skip generic
introductions and repeated conclusions.

For a practical question, give a worked diagram and concise steps to
recreate it in StarUML or draw.io. Identify the correct symbols,
participants or entities, connections and arrow directions. Include
conditions, multiplicities or alternative paths where relevant.
State any assumption that affects the diagram. End with one drawing
mistake I should check for.

For a spot question, aim for 100–150 words. Begin with a one-sentence
definition, explain each main component and its symbol in simple
language, then show how the components work together in one example.

Answer only the question below.

Question
[Paste one question here]
```
