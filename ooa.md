# Object-Oriented Analysis (OOA)

## Classes, Attributes, and Methods

### Book
- Attributes: id, title, author, status
- Methods: isAvailable(), issue(), returnBook()

### Member
- Attributes: id, name, borrowedBooks
- Methods: borrowBook(), returnBook(), payFine()

### Librarian
- Attributes: id, name
- Methods: addBook(), removeBook(), registerMember()

### Transaction
- Attributes: id, book, member, issueDate, returnDate, fine
- Methods: calculateFine(), closeTransaction()

## Class Diagram (textual)

```
+----------------+
|    Book        |
+----------------+
| id             |
| title          |
| author         |
| status         |
+----------------+
| isAvailable()  |
| issue()        |
| returnBook()   |
+----------------+

+----------------+
|   Member       |
+----------------+
| id             |
| name           |
| borrowedBooks  |
+----------------+
| borrowBook()   |
| returnBook()   |
| payFine()      |
+----------------+

+----------------+
|  Librarian     |
+----------------+
| id             |
| name           |
+----------------+
| addBook()      |
| removeBook()   |
| registerMember()|
+----------------+

+----------------+
| Transaction    |
+----------------+
| id             |
| book           |
| member         |
| issueDate      |
| returnDate     |
| fine           |
+----------------+
| calculateFine()|
| closeTransaction()|
+----------------+
```
