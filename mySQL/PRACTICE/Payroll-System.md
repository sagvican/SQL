A **Payroll Management System** is an excellent SQL project because it models how organizations manage **employees, departments, attendance, salaries, overtime, taxes, bonuses, deductions, leave, payroll processing, and payslips**. It reflects many of the core features found in systems such as Workday, SAP SuccessFactors, Oracle HCM, and ADP.

---

# Payroll Management System (Production-Level)

## Database

```sql
CREATE DATABASE PayrollDB;
USE PayrollDB;
```

---

# Entity Relationship Diagram (ERD)

```text
                           Departments
                                │
                                │
                           Employees
                                │
      ┌──────────────┬──────────┼──────────────┐
      │              │          │              │
 Attendance      LeaveRequests  Positions   BankAccounts
      │              │          │
      └──────────────┴──────────┘
                     │
                 Payrolls
                     │
      ┌──────────────┼──────────────┐
      │              │              │
 Bonuses       Deductions        Taxes
      │              │              │
      └──────────────┴──────────────┘
                     │
                 Payslips
```

---

# 1. Departments

```sql
CREATE TABLE Departments (
    department_id INT PRIMARY KEY AUTO_INCREMENT,
    department_name VARCHAR(100) NOT NULL,
    manager_name VARCHAR(100)
);
```

Examples

| Department |
| ---------- |
| HR         |
| IT         |
| Finance    |
| Sales      |
| Marketing  |

---

# 2. Positions

```sql
CREATE TABLE Positions (
    position_id INT PRIMARY KEY AUTO_INCREMENT,
    position_name VARCHAR(100),
    base_salary DECIMAL(12,2)
);
```

---

# 3. Employees

```sql
CREATE TABLE Employees (
    employee_id INT PRIMARY KEY AUTO_INCREMENT,
    department_id INT,
    position_id INT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    hire_date DATE,
    employment_status ENUM(
        'Active',
        'On Leave',
        'Terminated'
    ),

    FOREIGN KEY (department_id)
    REFERENCES Departments(department_id),

    FOREIGN KEY (position_id)
    REFERENCES Positions(position_id)
);
```

---

# 4. Attendance

```sql
CREATE TABLE Attendance (
    attendance_id INT PRIMARY KEY AUTO_INCREMENT,
    employee_id INT,
    attendance_date DATE,
    check_in TIME,
    check_out TIME,
    hours_worked DECIMAL(5,2),

    FOREIGN KEY (employee_id)
    REFERENCES Employees(employee_id)
);
```

---

# 5. Leave Requests

```sql
CREATE TABLE LeaveRequests (
    leave_id INT PRIMARY KEY AUTO_INCREMENT,
    employee_id INT,
    leave_type ENUM(
        'Annual',
        'Sick',
        'Unpaid',
        'Maternity',
        'Paternity'
    ),
    start_date DATE,
    end_date DATE,
    status ENUM(
        'Pending',
        'Approved',
        'Rejected'
    ),

    FOREIGN KEY (employee_id)
    REFERENCES Employees(employee_id)
);
```

---

# 6. Bank Accounts

```sql
CREATE TABLE BankAccounts (
    bank_account_id INT PRIMARY KEY AUTO_INCREMENT,
    employee_id INT,
    bank_name VARCHAR(100),
    account_number VARCHAR(50),
    account_holder_name VARCHAR(100),

    FOREIGN KEY (employee_id)
    REFERENCES Employees(employee_id)
);
```

---

# 7. Payroll

```sql
CREATE TABLE Payroll (
    payroll_id INT PRIMARY KEY AUTO_INCREMENT,
    employee_id INT,
    payroll_month DATE,
    basic_salary DECIMAL(12,2),
    overtime_pay DECIMAL(12,2),
    gross_salary DECIMAL(12,2),
    net_salary DECIMAL(12,2),

    FOREIGN KEY (employee_id)
    REFERENCES Employees(employee_id)
);
```

---

# 8. Bonuses

```sql
CREATE TABLE Bonuses (
    bonus_id INT PRIMARY KEY AUTO_INCREMENT,
    payroll_id INT,
    bonus_type VARCHAR(100),
    amount DECIMAL(12,2),

    FOREIGN KEY (payroll_id)
    REFERENCES Payroll(payroll_id)
);
```

---

# 9. Deductions

```sql
CREATE TABLE Deductions (
    deduction_id INT PRIMARY KEY AUTO_INCREMENT,
    payroll_id INT,
    deduction_type VARCHAR(100),
    amount DECIMAL(12,2),

    FOREIGN KEY (payroll_id)
    REFERENCES Payroll(payroll_id)
);
```

---

# 10. Taxes

```sql
CREATE TABLE Taxes (
    tax_id INT PRIMARY KEY AUTO_INCREMENT,
    payroll_id INT,
    tax_type VARCHAR(100),
    tax_amount DECIMAL(12,2),

    FOREIGN KEY (payroll_id)
    REFERENCES Payroll(payroll_id)
);
```

---

# 11. Payslips

```sql
CREATE TABLE Payslips (
    payslip_id INT PRIMARY KEY AUTO_INCREMENT,
    payroll_id INT,
    generated_date DATETIME,

    FOREIGN KEY (payroll_id)
    REFERENCES Payroll(payroll_id)
);
```

---

# SQL Practice Questions

## Beginner (30)

1. Show all employees.
2. Show all departments.
3. Show all positions.
4. List active employees.
5. Find employees hired after 2023.
6. Display attendance records.
7. Show approved leave requests.
8. List bank accounts.
9. Show payroll records.
10. Display payslips.
11. Count employees.
12. Count departments.
13. Count leave requests.
14. Count payroll records.
15. Count payslips.
16. Show employees in the IT department.
17. Display employees with overtime pay.
18. Find employees with no leave requests.
19. Show all bonuses.
20. Show all deductions.
21. Display all taxes.
22. Find employees earning more than $5,000.
23. Sort employees by hire date.
24. Display attendance for today.
25. Show employees on leave.
26. Find terminated employees.
27. Display payroll for the current month.
28. Show bank accounts by bank.
29. Display employee emails.
30. Show employees without bank accounts.

---

# Intermediate (50)

## JOIN Practice

Example:

```sql
SELECT
e.first_name,
e.last_name,
d.department_name
FROM Employees e
JOIN Departments d
ON e.department_id = d.department_id;
```

Practice:

* Employee + Department
* Employee + Position
* Employee + Attendance
* Employee + Leave Requests
* Employee + Payroll
* Employee + Bonuses
* Employee + Deductions
* Employee + Taxes
* Employee + Bank Account
* Payroll + Payslip
* Employee + Complete Salary Report

---

# GROUP BY Practice

* Employees by department
* Employees by position
* Total payroll by department
* Total overtime by month
* Total bonuses by month
* Total deductions by type
* Total tax collected
* Attendance by month
* Leave requests by type
* Average salary by department

---

# HAVING Practice

Find:

* Departments with more than 50 employees.
* Employees with more than 20 overtime hours.
* Departments with an average salary above $7,000.
* Employees who received more than three bonuses.
* Payroll months with total payouts over $1,000,000.

---

# Advanced (50)

## Subqueries

Find:

* Highest-paid employee.
* Lowest-paid employee.
* Employees earning above the average salary.
* Department with the highest payroll cost.
* Employees with no attendance records.
* Employees with no payroll records.
* Employee with the highest bonus.
* Most common deduction type.
* Employees with unpaid leave.
* Employee with the highest overtime pay.

---

# Window Functions

```sql
SELECT
employee_id,
net_salary,
RANK() OVER (ORDER BY net_salary DESC) AS salary_rank
FROM Payroll;
```

Practice:

* Rank employees by salary.
* Rank departments by payroll cost.
* Running total of payroll expenses.
* Monthly payroll trend.
* Top earners by department.
* Running average salary.
* Rank employees by overtime hours.

---

# Transaction Practice

### Process Payroll

```sql
START TRANSACTION;

INSERT INTO Payroll (
    employee_id,
    payroll_month,
    basic_salary,
    overtime_pay,
    gross_salary,
    net_salary
)
VALUES (
    5,
    '2026-08-01',
    5000,
    300,
    5300,
    4900
);

COMMIT;
```

### Approve Leave

```sql
START TRANSACTION;

UPDATE LeaveRequests
SET status = 'Approved'
WHERE leave_id = 15;

COMMIT;
```

---

# Stored Procedure Challenges

Create procedures to:

* Add an employee
* Update employee information
* Record attendance
* Apply for leave
* Approve leave
* Calculate monthly payroll
* Generate payslips
* Add bonuses
* Apply deductions
* Calculate taxes

---

# Trigger Challenges

Create triggers to:

* Automatically calculate gross salary after payroll creation.
* Prevent negative salary values.
* Prevent duplicate payroll records for the same employee and month.
* Generate a payslip after payroll processing.
* Log salary updates.
* Notify HR when leave is approved.
* Audit payroll changes.

---

# Real-World Business Reports

Write SQL queries to generate:

1. Payroll summary by department.
2. Monthly salary expense.
3. Top 10 highest-paid employees.
4. Overtime report.
5. Leave balance report.
6. Attendance summary.
7. Bonus distribution report.
8. Tax deduction report.
9. Employees without attendance records.
10. Employees with excessive overtime.
11. Payroll cost trend.
12. New hires by month.
13. Employee turnover report.
14. Average salary by position.
15. Department salary comparison.
16. Payslip generation report.
17. Payroll processing status.
18. Yearly payroll summary.
19. HR dashboard showing employee counts, attendance, leave, and payroll statistics.
20. Executive dashboard showing departments, payroll expenses, taxes, bonuses, deductions, overtime, and net salary trends.

---

# Production-Level Extensions

To make this system closer to enterprise payroll software, add:

* `SalaryGrades`
* `OvertimeRequests`
* `HolidayCalendar`
* `ShiftSchedules`
* `PerformanceReviews`
* `EmployeeBenefits`
* `InsurancePlans`
* `ProvidentFund` / `RetirementContributions`
* `ExpenseClaims`
* `Reimbursements`
* `PayrollAdjustments`
* `CurrencyRates` (for multinational companies)
* `TaxBrackets`
* `AuditLogs`
* `ApprovalWorkflows`
* `Documents` (contracts, IDs, tax forms)
* `EmployeeEmergencyContacts`
* `TrainingRecords`
* `TerminationRecords`
* `SalaryHistory`

This schema provides a realistic foundation for practicing SQL across CRUD operations, joins, aggregation, transactions, triggers, reporting, and analytics while modeling the core functionality of a modern payroll management system.
