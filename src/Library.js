const Book = require('./Book');
const Member = require('./Member');
const Librarian = require('./Librarian');
const Transaction = require('./Transaction');

class Library {
    constructor() {
        this.books = [];
        this.members = [];
        this.librarians = [];
        this.transactions = [];
    }
    searchBook(title) {
        return this.books.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
    }
    issueBook(bookId, memberId, librarianId, issueDate) {
        const book = this.books.find(b => b.id === bookId);
        const member = this.members.find(m => m.id === memberId);
        const librarian = this.librarians.find(l => l.id === librarianId);
        if (book && member && librarian && book.isAvailable()) {
            if (member.borrowBook(book)) {
                const tx = new Transaction(this.transactions.length + 1, book, member, issueDate);
                this.transactions.push(tx);
                return tx;
            }
        }
        return null;
    }
    returnBook(bookId, memberId, returnDate) {
        const book = this.books.find(b => b.id === bookId);
        const member = this.members.find(m => m.id === memberId);
        const tx = this.transactions.find(t => t.book.id === bookId && t.member.id === memberId && !t.returnDate);
        if (book && member && tx) {
            if (member.returnBook(book)) {
                const fine = tx.calculateFine(returnDate);
                tx.closeTransaction(returnDate, fine);
                member.fine += fine;
                return tx;
            }
        }
        return null;
    }
    viewBorrowedBooks(memberId) {
        const member = this.members.find(m => m.id === memberId);
        return member ? member.borrowedBooks : [];
    }
}

module.exports = Library;
