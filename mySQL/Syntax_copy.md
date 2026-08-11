> # SYNTAX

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