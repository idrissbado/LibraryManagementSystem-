# System Architecture Design

## Major Components
- **UI Layer:** Handles user interaction (web/mobile/desktop interface)
- **Business Logic Layer:** Implements core library rules (borrowing, returning, fines)
- **Data Access Layer:** Manages storage and retrieval of books, members, and transactions

## High-Level Architecture Diagram

```
+-------------------+
|    UI Layer       |
+-------------------+
          |
          v
+-------------------+
| Business Logic    |
+-------------------+
          |
          v
+-------------------+
| Data Access Layer |
+-------------------+
```

- UI Layer interacts with Business Logic
- Business Logic interacts with Data Access
- Data Access interfaces with the database
