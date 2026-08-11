> # ORDER BY, LIMIT & OFFSET

## SYNTAX

### ORDER BY
```sql
-- Ascending
SELECT *
FROM table_name
ORDER BY col_name ASC;
```

```sql
-- Descending
SELECT *
FROM table_name
ORDER BY col_name DESC;
```

```sql
-- Multiple Columns
SELECT *
FROM table_name
ORDER BY col1 ASC, col2 DESC;
```

### LIMIT

```sql
-- Limit
SELECT *
FROM table_name
LIMIT 5;
```

### OFFSET
- Used to skip a specified number of rows before beginning to return rows from a query result.

- SYNTAX : `OFFSET offset_count`

```sql
SELECT *
FROM table_name
LIMIT 5 OFFSET 10;
```
<br/>

---
> # QESTION 3

Using the same table:

* Display students sorted by marks ascending.
* Display students sorted by marks descending.
* Sort by city then marks.
* Display the top 5 students.
* Display students 4-6 using LIMIT with OFFSET.
---
<br/>

```sql
USE school_db;

-- Display students sorted by marks ascending.
SELECT * FROM students
ORDER BY marks ASC;

-- Display students sorted by marks descending.
SELECT * FROM students
ORDER BY marks DESC;

-- Sort by city then marks.
SELECT * FROM students
ORDER BY city, marks;

-- Display the top 5 students.
SELECT * FROM students
ORDER BY marks DESC
LIMIT 5;

-- Display students 4-6 using LIMIT with OFFSET.
SELECT * FROM students 
ORDER BY student_id 
LIMIT 3 OFFSET 3;
```