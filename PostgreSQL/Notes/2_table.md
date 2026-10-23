

## Creating Tables with Constraints

```sql
CREATE TABLE employees (
    employee_id SERIAL PRIMARY KEY, -- Auto-incrementing primary key
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    salary NUMERIC(10, 2) CHECK (salary > 0), -- Check constraint
    hire_date DATE DEFAULT CURRENT_DATE,
    department_id INT REFERENCES departments(id) ON DELETE SET NULL -- Foreign key
);
```

## Altering & Dropping Tables

```sql
-- Add a column
ALTER TABLE employees ADD COLUMN phone_number VARCHAR(20);

-- Modify column type
ALTER TABLE employees ALTER COLUMN salary TYPE NUMERIC(12, 2);

-- Drop a column
ALTER TABLE employees DROP COLUMN phone_number;

-- Drop table
DROP TABLE IF EXISTS employees CASCADE;
```

## Insert Data
```sql
-- Single insert
INSERT INTO employees (first_name, last_name, email, salary)
VALUES ('Jane', 'Doe', 'jane.doe@example.com', 85000.00);

-- Bulk insert
INSERT INTO employees (first_name, last_name, email, salary)
VALUES 
    ('Alex', 'Smith', 'alex.s@example.com', 62000.00),
    ('Sam', 'Wilson', 'sam.w@example.com', 71000.00);

-- Insert and return generated values (PostgreSQL feature)
INSERT INTO employees (first_name, last_name, email, salary)
VALUES ('Maria', 'Garcia', 'maria.g@example.com', 90000.00)
RETURNING employee_id, hire_date;
```

## Update & Delete
```sql
-- Update with condition
UPDATE employees
SET salary = salary * 1.05
WHERE department_id = 2;

-- Delete with condition
DELETE FROM employees
WHERE salary < 30000;

-- Upsert (Insert or Update on conflict)
INSERT INTO employees (employee_id, email, salary)
VALUES (1, 'jane.doe@example.com', 90000.00)
ON CONFLICT (employee_id) 
DO UPDATE SET salary = EXCLUDED.salary;
```

## Query Data
```sql
-- select all
SELECT * FROM table_name;

-- select specific
SELECT first_name, salary 
FROM employee;
```

## Aggregations & Grouping
```sql
SELECT 
    COUNT(*) AS total_employees,
    AVG(salary) AS avg_salary,
    MIN(salary) AS min_salary,
    MAX(salary) AS max_salary,
    SUM(salary) AS total_payroll
FROM employees;
```