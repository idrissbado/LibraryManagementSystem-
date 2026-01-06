class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.status = 'Available'; // Available, Issued, Lost
    }
    isAvailable() {
        return this.status === 'Available';
    }
    issue() {
        if (this.isAvailable()) {
            this.status = 'Issued';
            return true;
        }
        return false;
    }
    returnBook() {
        if (this.status === 'Issued') {
            this.status = 'Available';
            return true;
        }
        return false;
    }
    markLost() {
        this.status = 'Lost';
    }
}

module.exports = Book;
