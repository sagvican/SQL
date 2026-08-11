> # SYNTAX

## DATABASE

```sql
SHOW DATABASES; -- View all databases

CREATE DATABASE database_name; -- Create a database

USE database_name; -- Select a database

DROP DATABASE database_name; -- Delete a database
```

---

## TABLE

### Create Table

```sql
CREATE TABLE table_name (
    col1_name data_type constraint,
    col2_name data_type constraint
);
```

### View Tables

```sql
SHOW TABLES;
```

### Describe Table

```sql
DESCRIBE table_name;

DESC table_name;
```

### Rename Table

```sql
RENAME TABLE old_name TO new_name;
```

### Delete Table

```sql
DROP TABLE table_name;
```

### Delete Table if Exists

```sql
DROP TABLE IF EXISTS table_name;
```

### Empty Table

```sql
TRUNCATE TABLE table_name;
```

---

# INSERT

### Insert Single Row

```sql
INSERT INTO table_name
(col1, col2, col3)
VALUES
(val1, val2, val3);
```

### Insert Multiple Rows

```sql
INSERT INTO table_name
(col1, col2)
VALUES
(val1, val2),
(val3, val4),
(val5, val6);
```

### Insert All Columns

```sql
INSERT INTO table_name
VALUES
(val1, val2, val3);
```

---

# SELECT

### Select Everything

```sql
SELECT * FROM table_name;
```

### Select Specific Columns

```sql
SELECT col1, col2
FROM table_name;
```

### Remove Duplicate Values

```sql
SELECT DISTINCT col_name
FROM table_name;
```

### Alias

```sql
SELECT col_name AS alias_name
FROM table_name;
```

---

# WHERE

### Basic Condition

```sql
SELECT *
FROM table_name
WHERE condition;
```

Example

```sql
SELECT *
FROM students
WHERE age > 18;
```

---

# OPERATORS

### Comparison

```sql
=
!=
<>
>
<
>=
<=
```

Example

```sql
SELECT *
FROM students
WHERE marks >= 80;
```

---

# LOGICAL OPERATORS

### AND

```sql
SELECT *
FROM table_name
WHERE condition1
AND condition2;
```

### OR

```sql
SELECT *
FROM table_name
WHERE condition1
OR condition2;
```

### NOT

```sql
SELECT *
FROM table_name
WHERE NOT condition;
```

---

# BETWEEN

```sql
SELECT *
FROM table_name
WHERE col_name BETWEEN value1 AND value2;
```

---

# IN

```sql
SELECT *
FROM table_name
WHERE col_name IN (value1, value2, value3);
```

---

# LIKE

### Starts With

```sql
SELECT *
FROM table_name
WHERE col_name LIKE 'A%';
```

### Ends With

```sql
SELECT *
FROM table_name
WHERE col_name LIKE '%A';
```

### Contains

```sql
SELECT *
FROM table_name
WHERE col_name LIKE '%A%';
```

### Single Character

```sql
SELECT *
FROM table_name
WHERE col_name LIKE '_A%';
```

---

# IS NULL

```sql
SELECT *
FROM table_name
WHERE col_name IS NULL;
```

---

# IS NOT NULL

```sql
SELECT *
FROM table_name
WHERE col_name IS NOT NULL;
```

---

# ORDER BY

### Ascending

```sql
SELECT *
FROM table_name
ORDER BY col_name ASC;
```

### Descending

```sql
SELECT *
FROM table_name
ORDER BY col_name DESC;
```

### Multiple Columns

```sql
SELECT *
FROM table_name
ORDER BY col1 ASC, col2 DESC;
```

---

# LIMIT

```sql
SELECT *
FROM table_name
LIMIT 5;
```

### Offset
- Used to skip a specified number of rows before beginning to return rows from a query result.

- SYNTAX : `OFFSET offset_count`

```sql
SELECT *
FROM table_name
LIMIT 5 OFFSET 10;
```

---

# UPDATE

```sql
UPDATE table_name
SET col1 = value1,
    col2 = value2
WHERE condition;
```

---

# DELETE

```sql
DELETE FROM table_name
WHERE condition;
```

Delete All Rows

```sql
DELETE FROM table_name;
```

---

# ALTER TABLE (Add, Modify, Rename, Drop)

### Add Column

```sql
ALTER TABLE table_name
ADD column_name datatype;
```

### Modify Column

```sql
ALTER TABLE table_name
MODIFY column_name datatype;
```

### Rename Column

```sql
ALTER TABLE table_name
RENAME COLUMN old_name TO new_name;
```

### Drop Column

```sql
ALTER TABLE table_name
DROP COLUMN column_name;
```

---

# CONSTRAINTS

## PRIMARY KEY

```sql
CREATE TABLE table_name (
    id INT PRIMARY KEY
);
```

---

## FOREIGN KEY

```sql
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    FOREIGN KEY (customer_id)
    REFERENCES customers(customer_id)
);
```

---

## UNIQUE

```sql
email VARCHAR(100) UNIQUE
```

---

## NOT NULL

```sql
name VARCHAR(100) NOT NULL
```

---

## DEFAULT

```sql
status VARCHAR(20) DEFAULT 'Pending'
```

---

## CHECK

```sql
age INT CHECK (age >= 18)
```

---

## AUTO_INCREMENT

```sql
id INT AUTO_INCREMENT PRIMARY KEY
```

---

# AGGREGATE FUNCTIONS

### COUNT

```sql
SELECT COUNT(*)
FROM table_name;
```

### SUM

```sql
SELECT SUM(col_name)
FROM table_name;
```

### AVG

```sql
SELECT AVG(col_name)
FROM table_name;
```

### MAX

```sql
SELECT MAX(col_name)
FROM table_name;
```

### MIN

```sql
SELECT MIN(col_name)
FROM table_name;
```

---

# GROUP BY

```sql
SELECT department,
       COUNT(*)
FROM employees
GROUP BY department;
```

---

# HAVING

```sql
SELECT department,
       COUNT(*)
FROM employees
GROUP BY department
HAVING COUNT(*) > 5;
```

---

# JOINS

## INNER JOIN

```sql
SELECT *
FROM table1
INNER JOIN table2
ON table1.id = table2.id;
```

---

## LEFT JOIN

```sql
SELECT *
FROM table1
LEFT JOIN table2
ON table1.id = table2.id;
```

---

## RIGHT JOIN

```sql
SELECT *
FROM table1
RIGHT JOIN table2
ON table1.id = table2.id;
```

---

## FULL OUTER JOIN

*(Not supported directly in MySQL)*

```sql
SELECT *
FROM table1
FULL OUTER JOIN table2
ON table1.id = table2.id;
```

---

## CROSS JOIN

```sql
SELECT *
FROM table1
CROSS JOIN table2;
```

---

## SELF JOIN

```sql
SELECT a.name,
       b.name
FROM employee a
JOIN employee b
ON a.manager_id = b.id;
```

---

# UNION

```sql
SELECT col_name
FROM table1

UNION

SELECT col_name
FROM table2;
```

---

# UNION ALL

```sql
SELECT col_name
FROM table1

UNION ALL

SELECT col_name
FROM table2;
```

---

# INDEX

### Create Index

```sql
CREATE INDEX index_name
ON table_name(col_name);
```

### Unique Index

```sql
CREATE UNIQUE INDEX index_name
ON table_name(col_name);
```

### Drop Index

```sql
DROP INDEX index_name
ON table_name;
```

---

# VIEW

### Create View

```sql
CREATE VIEW view_name AS
SELECT *
FROM table_name;
```

### Query View

```sql
SELECT *
FROM view_name;
```

### Drop View

```sql
DROP VIEW view_name;
```

---

# SUBQUERY

```sql
SELECT *
FROM employees
WHERE salary >
(
    SELECT AVG(salary)
    FROM employees
);
```

---

# EXISTS

```sql
SELECT *
FROM customers c
WHERE EXISTS
(
    SELECT *
    FROM orders o
    WHERE c.id = o.customer_id
);
```

---

# ANY

```sql
SELECT *
FROM products
WHERE price > ANY
(
    SELECT price
    FROM products
    WHERE category = 'Electronics'
);
```

---

# ALL

```sql
SELECT *
FROM products
WHERE price > ALL
(
    SELECT price
    FROM products
    WHERE category = 'Electronics'
);
```

---

# CASE

```sql
SELECT name,
CASE
    WHEN marks >= 80 THEN 'A'
    WHEN marks >= 60 THEN 'B'
    ELSE 'C'
END AS grade
FROM students;
```

---

# COMMON TABLE EXPRESSION (CTE)

```sql
WITH cte_name AS
(
    SELECT *
    FROM employees
)
SELECT *
FROM cte_name;
```

---

# RECURSIVE CTE

```sql
WITH RECURSIVE numbers AS
(
    SELECT 1 AS n

    UNION ALL

    SELECT n + 1
    FROM numbers
    WHERE n < 10
)
SELECT *
FROM numbers;
```

---

# WINDOW FUNCTIONS

## ROW_NUMBER

```sql
SELECT *,
ROW_NUMBER() OVER
(
    ORDER BY salary DESC
)
FROM employees;
```

---

## RANK

```sql
SELECT *,
RANK() OVER
(
    ORDER BY salary DESC
)
FROM employees;
```

---

## DENSE_RANK

```sql
SELECT *,
DENSE_RANK() OVER
(
    ORDER BY salary DESC
)
FROM employees;
```

---

## LAG

```sql
SELECT *,
LAG(salary)
OVER
(
    ORDER BY salary
)
FROM employees;
```

---

## LEAD

```sql
SELECT *,
LEAD(salary)
OVER
(
    ORDER BY salary
)
FROM employees;
```

---

## PARTITION BY

```sql
SELECT *,
AVG(salary)
OVER
(
    PARTITION BY department
)
FROM employees;
```

---

# TRANSACTIONS

## Start Transaction

```sql
START TRANSACTION;
```

## Commit

```sql
COMMIT;
```

## Rollback

```sql
ROLLBACK;
```

## Savepoint

```sql
SAVEPOINT savepoint_name;
```

## Rollback to Savepoint

```sql
ROLLBACK TO savepoint_name;
```

---

# STORED PROCEDURE

```sql
DELIMITER //

CREATE PROCEDURE procedure_name()
BEGIN

    SELECT *
    FROM table_name;

END //

DELIMITER ;
```

---

# FUNCTION

```sql
DELIMITER //

CREATE FUNCTION function_name(num INT)
RETURNS INT
DETERMINISTIC

BEGIN

    RETURN num * num;

END //

DELIMITER ;
```

---

# TRIGGER

```sql
DELIMITER //

CREATE TRIGGER trigger_name

BEFORE INSERT
ON table_name

FOR EACH ROW

BEGIN

    -- SQL Statements

END //

DELIMITER ;
```

---

# EVENTS

```sql
CREATE EVENT event_name

ON SCHEDULE EVERY 1 DAY

DO

UPDATE table_name
SET status = 'Expired';
```

---

# USER MANAGEMENT

### Create User

```sql
CREATE USER 'username'@'localhost'
IDENTIFIED BY 'password';
```

### Grant Privileges

```sql
GRANT ALL PRIVILEGES
ON database_name.*
TO 'username'@'localhost';
```

### Remove Privileges

```sql
REVOKE ALL PRIVILEGES
ON database_name.*
FROM 'username'@'localhost';
```

### Apply Changes

```sql
FLUSH PRIVILEGES;
```

### Delete User

```sql
DROP USER 'username'@'localhost';
```

---

## Order

- `This is the order you type SQL` : _SELECT &rarr; FROM &rarr; JOIN &rarr; ON &rarr; WHERE &rarr; GROUP BY &rarr; HAVING &rarr; ORDER BY &rarr; LIMIT_

- `Even though SELECT is written first, SQL processes the query in this order:`
    1. FROM
    2. JOIN
    3. ON
    4. WHERE
    5. GROUP BY
    6. HAVING
    7. SELECT
    8. DISTINCT
    9. ORDER BY
    10. LIMIT

## Writing convention
- Write SQL Keywords in UPPERCASE.

- Use lowercase for database, table, and column names.

- Use snake_case for identifiers. Example : student_id, first_name, order_details, created_at etc.

- Put each major clause(SELCT, FROM, WHERE etc) on a new line.

- Write string literals in 'single quotes'.

- End every statement with a semicolon.

## END