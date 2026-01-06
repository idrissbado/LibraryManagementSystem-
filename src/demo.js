// Demo for Library Management System Implementation
const Book = require('./Book');
const Member = require('./Member');
const Librarian = require('./Librarian');
const Library = require('./Library');

const library = new Library();
const librarian = new Librarian(1, 'Libby');
library.librarians.push(librarian);

// Add books
librarian.addBook(library, new Book(101, '1984', 'George Orwell'));
librarian.addBook(library, new Book(102, 'Brave New World', 'Aldous Huxley'));
librarian.addBook(library, new Book(103, 'Fahrenheit 451', 'Ray Bradbury'));

// Register members
librarian.registerMember(library, new Member(1, 'Alice'));
librarian.registerMember(library, new Member(2, 'Bob'));

// Search book
console.log('Search for "1984":', library.searchBook('1984'));

// Issue book
console.log('\n--- Issue Book ---');
const tx1 = library.issueBook(101, 1, 1, '2026-01-01');
console.log('Transaction:', tx1);

// View borrowed books
console.log('\n--- Alice Borrowed Books ---');
console.log(library.viewBorrowedBooks(1));

// Return book (late)
console.log('\n--- Return Book (Late) ---');
const tx2 = library.returnBook(101, 1, '2026-01-20');
console.log('Transaction:', tx2);
console.log('Alice fine:', library.members[0].fine);

// Try to issue unavailable book
console.log('\n--- Try to Issue Unavailable Book ---');
const tx3 = library.issueBook(101, 2, 1, '2026-01-21');
console.log('Transaction:', tx3);
