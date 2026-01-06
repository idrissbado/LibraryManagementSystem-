# Data, Functional, and Behavioral Modeling

## Data Model
- Book: id, title, author, status
- Member: id, name, borrowedBooks
- Transaction: id, book, member, issueDate, returnDate, fine

## Functional Model
- Search book by title/author
- Issue book to member
- Return book
- Register new member
- Add/remove book
- Calculate fine for late return

## Behavioral Model
- Book transitions: Available → Issued → Returned/Lost
- Member borrows/returns books, pays fines
- Librarian manages books and members
