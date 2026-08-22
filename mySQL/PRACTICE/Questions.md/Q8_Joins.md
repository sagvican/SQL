> # JOINS
- JOINs are used to combine rows from two or more tables based on a related column.

- `TYPES`
    - **INNER JOIN** — _returns matching rows from both tables._

    - **LEFT JOIN / LEFT OUTER JOIN** — _returns all rows from the left table and matching rows from the right._

    - **RIGHT JOIN / RIGHT OUTER JOIN** — _returns all rows from the right table and matching rows from the left._

    - **FULL JOIN / FULL OUTER JOIN** — _returns all rows from both tables._

    - **CROSS JOIN** — _returns every possible combination of rows._

    - **SELF JOIN** — _joins a table with itself._

> NOTE : _word OUTER is optional_
---

## INNER JOIN
```sql
SELECT *
FROM table1
INNER JOIN table2
ON table1.id = table2.id; -- common/related column
```

## LEFT JOIN
```sql
SELECT *
FROM table1
LEFT JOIN table2
ON table1.id = table2.id; -- common/related column
```

## RIGHT JOIN
```sql
SELECT *
FROM table1
RIGHT JOIN table2
ON table1.id = table2.id; -- common/related column
```

---
## FULL OUTER JOIN
*(Not supported directly in MySQL)*
```sql
SELECT *
FROM table1
FULL OUTER JOIN table2
ON table1.id = table2.id; -- common/related column
```

## CROSS JOIN
```sql
SELECT *
FROM table1
CROSS JOIN table2;
-- NO common/related column required
```

## SELF JOIN
```sql
SELECT a.column1, b.column2
FROM table_name AS a
JOIN table_name AS b
ON a.common_column = b.common_column; -- common/related column but within same table

-- use it when rows in the same table are related to other rows in that same table.

-- a and b aliases name for the same table.
```

---
# Question 8 - Joins

Create another table named **courses**.

| Column      | Type            |
| ----------- | --------------- |
| course_id   | INT PRIMARY KEY |
| course_name | VARCHAR(100)    |

Insert **5 courses**.

Create another table:

**enrollments**

| Column        | Type            |
| ------------- | --------------- |
| enrollment_id | INT PRIMARY KEY |
| student_id    | INT             |
| course_id     | INT             |

Insert **10 enrollments**.

Now perform:

* INNER JOIN
* LEFT JOIN
* RIGHT JOIN
* CROSS JOIN
* SELF JOIN (Create an employees table with managers.)

---

```sql
USE school_db;

CREATE TABLE courses (
	course_id INT PRIMARY KEY,
	course_name VARCHAR(100)
);

INSERT INTO courses 
(course_id, course_name)
VALUES
(101, 'DBMS'),
(102, 'AI'),
(103, 'DSA'),
(104, 'Java'),
(105, 'Python');

CREATE TABLE enrollments (
	enrollment_id INT PRIMARY  KEY,
	student_id INT,
	course_id INT
);

INSERT INTO enrollments
(enrollment_id, student_id, course_id)
VALUES 
(201, 1, 104),
(202, 4, 101),
(203, 2, 104),
(204, 7, 102),
(205, 11, 103),
(206, 8, 103),
(207, 9, 103),
(208, 10, 101),
(209, 3, 102),
(210, 6, 101);

-- Inner Join
SELECT *
FROM courses
INNER JOIN enrollments
ON courses.course_id = enrollments.course_id;

-- LEFT JOIN
SELECT *
FROM courses
LEFT JOIN enrollments
ON courses.course_id = enrollments.course_id;

-- RIGHT JOIN
SELECT *
FROM courses
RIGHT JOIN enrollments
ON courses.course_id = enrollments.course_id;

-- CROSS JOIN
SELECT * 
FROM courses
CROSS JOIN enrollments;

-- SELF JOIN (Create an employees table with managers.)
CREATE TABLE employees (
	e_id INT PRIMARY KEY,
	e_name VARCHAR(50),
	e_manager INT
);

INSERT INTO employees 
(e_id, e_name, e_manager)
VALUES 
(301, 'Ram', NULL),
(302, 'Laxman', 301),
(303, 'Sita', 301);
-- e_manager tells us which employee is the manager.

SELECT e.e_name AS employee,
       m.e_name AS manager
FROM employees e
LEFT JOIN employees m
ON e.e_manager = m.e_id;


-- Tip: In real SQL queries, it's usually better to avoid SELECT * when joining tables and explicitly choose the columns you need.
```

```
Key idea: e and m are aliases representing two different roles of the same employees table.

employees e              employees m
     ↓                        ↓
employee                  manager
e.e_manager  ─────────→  m.e_id
```