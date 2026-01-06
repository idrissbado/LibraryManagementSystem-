# Library Management System (Implementation)

[![Node](https://img.shields.io/badge/Node-18%2B-43853d?logo=node.js&logoColor=white)](https://nodejs.org/)
[![OOP](https://img.shields.io/badge/Design-OOP-blue)](#)

## Features
- Book, Member, Librarian, Transaction classes
- Borrow/return books, pay fines
- Search books
- Track transactions and book status
- Demo script for usage

## Usage
```bash
cd src
node demo.js
```

## Example Output
```
Search for "1984": [ Book { id: 101, title: '1984', author: 'George Orwell', status: 'Available' } ]

--- Issue Book ---
Transaction: Transaction { ... }

--- Alice Borrowed Books ---
[ Book { id: 101, title: '1984', author: 'George Orwell', status: 'Issued' } ]

--- Return Book (Late) ---
Transaction: Transaction { ... }
Alice fine: 5

--- Try to Issue Unavailable Book ---
Transaction: null
```

---

*See demo.js for a walkthrough of the main features.*