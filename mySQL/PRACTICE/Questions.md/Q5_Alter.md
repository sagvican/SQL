> # ALTER TABLE (Add, Modify, Rename, Drop)

## SYNTAX
```sql
-- Add Column
ALTER TABLE table_name
ADD column_name datatype;


-- Modify Column
ALTER TABLE table_name
MODIFY column_name datatype;


-- Rename Column
ALTER TABLE table_name
RENAME COLUMN old_name TO new_name;


-- Drop Column
ALTER TABLE table_name
DROP COLUMN column_name;
```
<br/>

---
> # Question 5

Modify the students table by:

* Add a `phone_number`.
* Add a `grade`.
* Rename `marks` to `exam_marks`.
* Change phone_number datatype if necessary.
* Drop the `phone_number` column.

---

```sql
USE school_db;

-- Add a `phone_number`.
ALTER TABLE students
ADD phone_number INT;

-- Add a `grade`.
ALTER TABLE students
ADD grade varchar(50);

-- Rename `marks` to `exam_marks`.
ALTER TABLE students
RENAME COLUMN marks TO exam_marks;

-- Change phone_number datatype if necessary.
ALTER TABLE students
MODIFY phone_number varchar(50);
DESCRIBE students; -- Verify

-- Drop the `phone_number` column.
ALTER TABLE students
DROP COLUMN phone_number;
```
