A **real-world Banking Management System** is one of the best SQL practice projects because it involves customers, accounts, transactions, loans, cards, branches, and auditing. It closely resembles the kinds of databases used by banks (though real banks are much more complex).

---

# Banking Management System (Real-Life Schema)

## Database

```sql
CREATE DATABASE BankingSystem;
USE BankingSystem;
```

---

# Entity Relationship Overview

```text
Customer
    │
    ├────────────┐
    │            │
 Accounts     Loans
    │
    ├────────────┐
    │            │
Transactions  Cards
    │
Branches
    │
Employees
```

---

# 1. Customers

```sql
CREATE TABLE Customers (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    dob DATE,
    gender VARCHAR(10),
    phone VARCHAR(20) UNIQUE,
    email VARCHAR(100) UNIQUE,
    address TEXT,
    national_id VARCHAR(30) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Example

| customer_id | Name          |
| ----------- | ------------- |
| 1           | Alice Johnson |
| 2           | Bob Smith     |

---

# 2. Branches

```sql
CREATE TABLE Branches (
    branch_id INT PRIMARY KEY AUTO_INCREMENT,
    branch_name VARCHAR(100),
    city VARCHAR(100),
    address TEXT
);
```

---

# 3. Employees

```sql
CREATE TABLE Employees (
    employee_id INT PRIMARY KEY AUTO_INCREMENT,
    branch_id INT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    job_title VARCHAR(50),
    salary DECIMAL(12,2),

    FOREIGN KEY(branch_id)
    REFERENCES Branches(branch_id)
);
```

---

# 4. Account Types

```sql
CREATE TABLE AccountTypes (
    account_type_id INT PRIMARY KEY AUTO_INCREMENT,
    account_name VARCHAR(50),
    interest_rate DECIMAL(5,2),
    minimum_balance DECIMAL(10,2)
);
```

Example

| ID | Type          |
| -- | ------------- |
| 1  | Savings       |
| 2  | Current       |
| 3  | Fixed Deposit |

---

# 5. Accounts

```sql
CREATE TABLE Accounts (
    account_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    account_type_id INT,
    branch_id INT,
    account_number VARCHAR(25) UNIQUE,
    balance DECIMAL(15,2),
    status VARCHAR(20),
    opened_date DATE,

    FOREIGN KEY(customer_id)
    REFERENCES Customers(customer_id),

    FOREIGN KEY(account_type_id)
    REFERENCES AccountTypes(account_type_id),

    FOREIGN KEY(branch_id)
    REFERENCES Branches(branch_id)
);
```

---

# 6. Transactions

```sql
CREATE TABLE Transactions (
    transaction_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    account_id INT,
    transaction_type VARCHAR(20),
    amount DECIMAL(15,2),
    transaction_date DATETIME,
    description VARCHAR(255),

    FOREIGN KEY(account_id)
    REFERENCES Accounts(account_id)
);
```

Transaction types

* Deposit
* Withdrawal
* Transfer
* Interest
* Fee

---

# 7. Cards

```sql
CREATE TABLE Cards (
    card_id INT PRIMARY KEY AUTO_INCREMENT,
    account_id INT,
    card_number VARCHAR(20) UNIQUE,
    card_type VARCHAR(30),
    expiry_date DATE,
    status VARCHAR(20),

    FOREIGN KEY(account_id)
    REFERENCES Accounts(account_id)
);
```

---

# 8. Loans

```sql
CREATE TABLE Loans (
    loan_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    loan_type VARCHAR(50),
    amount DECIMAL(15,2),
    interest_rate DECIMAL(5,2),
    start_date DATE,
    end_date DATE,
    status VARCHAR(20),

    FOREIGN KEY(customer_id)
    REFERENCES Customers(customer_id)
);
```

---

# 9. Loan Payments

```sql
CREATE TABLE LoanPayments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    loan_id INT,
    payment_date DATE,
    amount DECIMAL(12,2),

    FOREIGN KEY(loan_id)
    REFERENCES Loans(loan_id)
);
```

---

# 10. Beneficiaries

```sql
CREATE TABLE Beneficiaries (
    beneficiary_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    beneficiary_account VARCHAR(30),
    beneficiary_name VARCHAR(100),

    FOREIGN KEY(customer_id)
    REFERENCES Customers(customer_id)
);
```

---

# Real-Life Practice Questions

## Beginner (25)

1. Show all customers.
2. Show all active accounts.
3. Find customers from Kathmandu.
4. Find savings accounts.
5. Show balances greater than 100,000.
6. Find all employees in Branch 1.
7. Display all loan accounts.
8. Show all debit cards.
9. Find customers with Gmail addresses.
10. Count customers.
11. Count accounts.
12. Count loans.
13. Count cards.
14. Display account numbers.
15. Sort customers by name.
16. Sort accounts by balance.
17. Find customers born after 1995.
18. Show accounts opened this year.
19. Display branches.
20. Find inactive accounts.
21. List account types.
22. Show all deposits.
23. Show all withdrawals.
24. Display transaction history for one account.
25. Find customers without loans.

---

# Intermediate (50)

## JOIN

1. Customer + Account
2. Customer + Branch
3. Customer + Loan
4. Customer + Card
5. Customer + Transactions
6. Employee + Branch
7. Account + Account Type
8. Loan + Payments
9. Customer + Beneficiary
10. Customer + All Accounts

Example

```sql
SELECT
c.first_name,
c.last_name,
a.account_number,
a.balance
FROM Customers c
JOIN Accounts a
ON c.customer_id=a.customer_id;
```

---

## GROUP BY

* Total balance by branch
* Customers by city
* Loans by branch
* Cards by type
* Accounts by type
* Deposits by month
* Withdrawals by month
* Average balance
* Highest balance per branch
* Lowest balance per branch

---

## HAVING

Find branches having

* more than 500 customers
* total balance > 1 crore
* average balance > 100000
* more than 50 loans

---

# Advanced (50)

## Subqueries

Find

* Highest balance
* Second highest balance
* Third highest balance
* Customers above average balance
* Accounts below average balance
* Largest loan
* Smallest loan
* Customers without transactions
* Accounts without cards
* Customers with multiple accounts

---

## Window Functions

Find

* Rank customers by balance

```sql
SELECT
customer_id,
balance,
RANK() OVER(ORDER BY balance DESC)
FROM Accounts;
```

Practice

* Running balance
* Daily deposits
* Monthly deposits
* Monthly withdrawals
* Top 5 customers
* Bottom 5 customers
* Running total
* Rolling average

---

# Transaction-Based Practice

### Deposit

```sql
UPDATE Accounts
SET balance=balance+5000
WHERE account_id=10;
```

---

### Withdrawal

```sql
UPDATE Accounts
SET balance=balance-1000
WHERE account_id=10;
```

---

### Transfer

```sql
START TRANSACTION;

UPDATE Accounts
SET balance=balance-2000
WHERE account_id=1;

UPDATE Accounts
SET balance=balance+2000
WHERE account_id=2;

COMMIT;
```

---

# Stored Procedure Challenge

Create procedures for

* Open Account
* Close Account
* Deposit Money
* Withdraw Money
* Transfer Money
* Apply Loan
* Pay Loan
* Generate Statement

---

# Trigger Challenge

Automatically

* Log every transaction
* Update account balance after a transaction
* Prevent negative balances
* Prevent duplicate account numbers
* Audit loan payments
* Record failed transactions

---

# Reporting Queries

Build reports such as:

* Top 10 customers by balance
* Daily cash flow
* Monthly deposits vs. withdrawals
* Branch performance
* Dormant accounts (no activity in 1 year)
* Loan repayment status
* Customer account summary
* High-value transactions (e.g., > 1,000,000)
* New accounts opened this month
* Interest earned by savings accounts

---

# Real-World Extensions

To make the system closer to a production banking application, you can also add tables for:

* `Currencies` (multi-currency accounts)
* `ExchangeRates`
* `ATMTransactions`
* `OnlineBankingUsers`
* `LoginAudit`
* `KYCDocuments`
* `Nominees`
* `ChequeBooks`
* `FixedDeposits`
* `Notifications`
* `FraudAlerts`
* `TransactionLimits`
* `ScheduledPayments`

This schema gives you a solid foundation for practicing SQL with realistic banking scenarios while remaining manageable enough for learning.
