class Member {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.borrowedBooks = [];
        this.fine = 0;
    }
    borrowBook(book) {
        if (book.isAvailable()) {
            book.issue();
            this.borrowedBooks.push(book);
            return true;
        }
        return false;
    }
    returnBook(book) {
        const idx = this.borrowedBooks.findIndex(b => b.id === book.id);
        if (idx !== -1) {
            book.returnBook();
            this.borrowedBooks.splice(idx, 1);
            return true;
        }
        return false;
    }
    payFine(amount) {
        this.fine = Math.max(0, this.fine - amount);
    }
}

module.exports = Member;
