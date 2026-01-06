class Librarian {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    addBook(library, book) {
        library.books.push(book);
    }
    removeBook(library, bookId) {
        const idx = library.books.findIndex(b => b.id === bookId);
        if (idx !== -1) library.books.splice(idx, 1);
    }
    registerMember(library, member) {
        library.members.push(member);
    }
}

module.exports = Librarian;
