> # UPDATE & DELETE

## SYNTAX

```sql
-- UPDATE
UPDATE table_name
SET col1 = value1,
    col2 = value2
WHERE condition;


-- DELETE row
DELETE FROM table_name
WHERE condition;


-- DELETE All Rows
DELETE FROM table_name;
```
<br/>

---
> # QUESTION 4

* Update one student's city.
* Increase marks of every student by 5.
* Change admission date for one student.
* Delete students whose marks are below 40.
* Delete one student by ID.
---
<br/>

```sql
USE school_db;

-- Update one student's city.
UPDATE students 
SET city = 'Inaruwa'
WHERE first_name = 'Bishnu';

-- Increase marks of every student by 5.
UPDATE students
SET marks = marks + 5; 
/*
SET SQL_SAFE_UPDATES = 0; // IF SAFE MODE IS ON
UPDATE students 
SET marks = marks + 5 
WHERE student_id > 0; // if throws error as above lacks where clause
SET SQL_SAFE_UPDATES = 1; // Turn off 
 */

-- Change admission date for one student.
UPDATE students
SET admission_date = '2025-05-15'
WHERE first_name = 'Anony';

-- Delete students whose marks are below 40.
DELETE FROM students
WHERE marks < 40;

-- Delete one student by ID.
DELETE FROM students
WHERE student_id = 5;
```