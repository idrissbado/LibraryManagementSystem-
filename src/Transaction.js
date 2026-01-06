class Transaction {
    constructor(id, book, member, issueDate) {
        this.id = id;
        this.book = book;
        this.member = member;
        this.issueDate = issueDate;
        this.returnDate = null;
        this.fine = 0;
    }
    closeTransaction(returnDate, fine = 0) {
        this.returnDate = returnDate;
        this.fine = fine;
    }
    calculateFine(currentDate, dueDays = 14, finePerDay = 1) {
        if (!this.returnDate) return 0;
        const issue = new Date(this.issueDate);
        const ret = new Date(this.returnDate);
        const diffDays = Math.ceil((ret - issue) / (1000 * 60 * 60 * 24));
        if (diffDays > dueDays) {
            return (diffDays - dueDays) * finePerDay;
        }
        return 0;
    }
}

module.exports = Transaction;
