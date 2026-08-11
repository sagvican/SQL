> # AGGREGATE FUNCTIONS

## SYNTAX(Count, Sum, Min, Max, Avg)
```sql
-- COUNT
SELECT COUNT(*)
FROM table_name;

-- SUM
SELECT SUM(col_name)
FROM table_name;

-- AVG
SELECT AVG(col_name)
FROM table_name;

-- MAX
SELECT MAX(col_name)
FROM table_name;

-- MIN
SELECT MIN(col_name)
FROM table_name;
```

---
<br/>

> # QUESTION 6

Find:

* Total students.
* Highest marks.
* Lowest marks.
* Average marks.
* Sum of all marks.

---
<br/>

```sql
use school_db;

-- Total students.
SELECT COUNT(*) FROM students;

-- Highest marks.
SELECT MAX(exam_marks) FROM students;

-- Lowest marks.
SELECT MIN(exam_marks) FROM students;

-- Average marks.
SELECT AVG(exam_marks) FROM students;

-- Sum of all marks.
SELECT SUM(exam_marks) FROM students;
```