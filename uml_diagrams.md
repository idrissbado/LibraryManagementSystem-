# UML Diagrams

## Use Case Diagram (textual)

```
Actors: Librarian, Member

Use Cases:
- Search Book (Member, Librarian)
- Issue Book (Librarian)
- Return Book (Librarian)
- Register Member (Librarian)
- Add/Remove Book (Librarian)
- View Borrowed Books (Member)
- Pay Fine (Member)
```

## Sequence Diagram: Issue Book

```
Member -> Librarian: Request to issue book
Librarian -> Book: Check availability
Book -> Librarian: Available/Not available
Librarian -> Transaction: Create transaction
Librarian -> Member: Confirm issue
```

## Sequence Diagram: Return Book

```
Member -> Librarian: Return book
Librarian -> Transaction: Update return date
Librarian -> Book: Mark as available
Librarian -> Member: Confirm return
```

## State Diagram: Book

```
[Available] --issue()--> [Issued]
[Issued] --returnBook()--> [Available]
[Issued] --lost()--> [Lost]
```
