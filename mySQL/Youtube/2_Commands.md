> # Commands

## General Order
```sql
SELECT cols
FROM table_name
WHERE condition
GROUP BY col
HAVING condition
ORDER BY cols ASC;
```

## SQL writing conventions

- Keywords in UPPERCASE: Write all SQL reserved words, clauses, and functions in capital letters (e.g., SELECT, FROM, WHERE, JOIN, COUNT()). Not case sensitive but it is common practice.

- Identifiers in lowercase: Write database names, tables, and columns in lowercase.

- Snake Case for Multi-word Names: Separate words in identifiers using underscores (e.g., employee_id, sales_history) instead of using camelCase.

- Singular Table Names: Use singular nouns for table names (e.g., customer instead of customers).

- Avoid Reserved Words: Never name tables or columns after existing SQL keywords (like date, user, or table).

- One Clause Per Line: Start major clauses on a new line to make the query easily scannable.

- Use Semicolons: End every individual query statement with a semicolon (;).

```sql
SHOW DATABASES; -- Displays all databases
SHOW TABLES; -- Displays tables

CREATE DATABASE db_name; -- To create database
CREATE DATABASE IF NOT EXISTS db_name; -- Creates if doesn't exists

DROP DATABASE db_name; -- To drop database
DROP DATABASE IF EXISTS db_name; -- Only deletes if exists

USE db_name; -- To use specific database
```

## Create Table

```sql
/*
USE db_name;

CREATE TABLE table_name(
    column_name1 datatype constraint,
    column_name2 datatype constraint,
    column_name3 datatype constraint,
);
*/

-- Create table having fields id, name and age
CREATE TABLE student (
    id INT PRIMARY KEY,
    name VARCHAR(50), -- recommended to use varchar instead of char
    age INT NOT NULL
);
```

## Insert Data into table
```sql
/*
INSERT INTO table_name
(colName1, colName2)
VALUES
(col1_v1, col2_v1),
(col1_v2, col2_v2);
*/

-- Inserting single row data
INSERT INTO student (id, name, age) 
VALUES (1, "Anonymous", 26); 

-- Insert in multiple rows
INSERT INTO student 
(id, name, age) 
VALUES
(2, "AR", 19),
(3, "Anon", 22);
```

## Display all table data
```sql
SELECT * FROM table_name; -- Displays every row and every column from table_name. All data of tables.
```

## Select Specific columns
```sql
/* SELECT col1, col2 FROM table_name; */

SELECT name, age
FROM student;
```
## Select distinct col
```sql
SELECT DISTINCT col FROM table_name; -- displays unique value(no duplicate) from that column
```

## Alias
```sql
-- You can also give a column an alias:
SELECT name AS username
FROM student;
```

## EXAMPLE
- `Question`: Create a database for your company named XYZ.
    - Create a table inside this DB to store employee info (id, name, and salary).
    - Add following information in the DB:
        - 1, adam, 25000
        - 2, bob, 30000
        - 3, casey, 40000
    - Select and view all your table data.

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS XYZ;

-- Use db
USE XYZ;

-- Create table
CREATE TABLE employee(
    id INT,
    name VARCHAR(100),
    salary INT
    PRIMARY KEY (id); -- Another method: Making id a primary key
);

-- Insert data into table
INSERT INTO employee
(id, name, salary)
VALUES
(1, "adam", 25000),
(2, "bob", 30000),
(3, "casey", 40000);

-- Display table data
SELECT * FROM employee;
``` 

## Update (update existing rows)
```sql
-- SYNTAX
UPDATE table_name
SET col1 = val1, col2 = val2
WHERE condition;
```
```sql
-- To update grade for marks obtaining >= 80 to A
UPDATE student
SET grade = "A"
WHERE marks >= "80"
```

> _By deafault : SAFE MODE IS ON to prevent unwanted modifications. So inorder to turn of use `SET SQL_SAFE_UPDATES=0;`_

```sql
-- To increase or update marks by 1
UPDATE student
SET marks = marks + 1; 
```

## DELETE
- To delete existing rows

```sql
-- SYNTAX
DELETE FROM table_name
WHERE condition;
```

```sql
-- To delete rows containing marsk < 33
DELETE FROM student
WHERE marks < 33;
```

## Alter
- To change the schema

```sql
-- ADD column
ALTER TABLE table_name
ADD COLUMN column_name datatype constraint;

-- DROP column
ALTER TABLE table_name
DROP COLUMN column_name;

-- RENAME table
ALTER TABLE table_name
RENAME TO new_table_name;

-- CHANGE Column(rename)
ALTER TABLE table_name
CHANGE COLUMN old_name new_name new_datatype new_constraint;

-- MODIFY Column (modify datatype/ constraint)
ALTER TABLE table_name
MODIFY col_name new_datatype new_constraint;
```

## Truncate
- To delete table's data
 
```sql
TRUNCATE TABLE table_name; -- deletes entire table data
```

## END

