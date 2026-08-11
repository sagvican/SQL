> # GROUP BY & HAVING

## SYNTAX 
```sql
 -- GROUP BY
SELECT department,
COUNT(*)
FROM employees
GROUP BY department;

-- HAVING
SELECT department,
COUNT(*)
FROM employees
GROUP BY department
HAVING COUNT(*) > 5;
```
<br />


---
> # QUESTION 7 

Find:

* Number of students in each city.
* Average marks per city.
* Highest marks per city.
* Cities having more than one student.
* Cities whose average marks exceed 75.
---
<br />

```sql
USE school_db;

-- Number of students in each city.
SELECT city, COUNT(*)
FROM students
GROUP BY city;

-- Average marks per city.
SELECT city, AVG(exam_marks)
FROM students
GROUP BY city;

-- Highest marks per city.
SELECT city, MAX(exam_marks)
FROM students
GROUP BY city;

-- Cities having more than one student.
SELECT city, COUNT(*)
FROM students
GROUP BY city 
HAVING COUNT(*) > 1;

-- Cities whose average marks exceed 75.
SELECT city, AVG(exam_marks) AS average_marks
FROM students
GROUP BY city
HAVING AVG(exam_marks) > 75;
```