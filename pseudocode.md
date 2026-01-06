# Abstraction to Implementation (Pseudocode)

## Book Class (Pseudocode)

```
class Book {
    id
    title
    author
    status // Available, Issued, Lost

    isAvailable() {
        return this.status == 'Available'
    }
    issue() {
        if (this.isAvailable()) {
            this.status = 'Issued'
        }
    }
    returnBook() {
        if (this.status == 'Issued') {
            this.status = 'Available'
        }
    }
}
```

## Member Class (Pseudocode)

```
class Member {
    id
    name
    borrowedBooks = []

    borrowBook(book) {
        if (book.isAvailable()) {
            book.issue()
            this.borrowedBooks.push(book)
        }
    }
    returnBook(book) {
        book.returnBook()
        // remove from borrowedBooks
    }
}
```
