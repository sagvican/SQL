> # Database, Constraints, Table, Insert, Select, & Alias

## DATABASE
```sql
SHOW DATABASES; -- View all databases

CREATE DATABASE database_name; -- Create a database

USE database_name; -- Select a database

DROP DATABASE database_name; -- Delete a database
```

## CONSTRAINTS
```sql
-- PRIMARY KEY
CREATE TABLE table_name (
    id INT PRIMARY KEY
);
```

```sql
-- FOREIGN KEY
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    FOREIGN KEY (customer_id)
    REFERENCES customers(customer_id)
);
```

```sql
-- UNIQUE
email VARCHAR(100) UNIQUE
```

```sql
-- NOT NULL
name VARCHAR(100) NOT NULL
```

```sql
-- DEFAULT : - A constraint that specifies a default value to use when no value is explicitly provided in an INSERT statement.

status VARCHAR(20) DEFAULT 'Pending'
```

```sql
-- CHECK : - used to limit the type of data that can be inserted into a column or an entire table. It ensures that all values in a column satisfy a specific Boolean (true/false) condition.

age INT CHECK (age >= 18)
```

```sql
-- AUTO_INCREMENT : Automatically generates unique number when a new record is inserted into a table.

id INT AUTO_INCREMENT PRIMARY KEY
```
<br/>


## TABLE

```sql
-- Create Table
CREATE TABLE table_name (
    col1_name data_type constraint,
    col2_name data_type constraint
);
```

```sql
-- View Tables
SHOW TABLES;
```

```sql
-- Describe Table
DESCRIBE table_name;

DESC table_name;
```

```sql
-- Rename Table
RENAME TABLE old_name TO new_name;
```

```sql
-- Delete Table
DROP TABLE table_name;
```

```sql
-- Delete Table if Exists
DROP TABLE IF EXISTS table_name;
```

```sql
-- Empty Table
TRUNCATE TABLE table_name;
```


## INSERT

```sql
-- Insert Single Row
INSERT INTO table_name
(col1, col2, col3)
VALUES
(val1, val2, val3);
```

```sql
-- Insert Multiple Rows
INSERT INTO table_name
(col1, col2)
VALUES
(val1, val2),
(val3, val4),
(val5, val6);
```

```sql
-- Insert All Columns
INSERT INTO table_name
VALUES
(val1, val2, val3);
```


## SELECT

```sql
-- Select Everything
SELECT * FROM table_name;
```

```sql
-- Select Specific Columns
SELECT col1, col2
FROM table_name;
```

```sql
-- Remove Duplicate Values
SELECT DISTINCT col_name
FROM table_name;
```

## Alias

```sql
SELECT col_name AS alias_name
FROM table_name;
```
<br/>

---
> # QUESTIOIN 1

Create a database named **`school_db`**.

Create a table named **`students`** with the following columns:

| Column         | Type         | Constraints                |
| -------------- | ------------ | -------------------------- |
| student_id     | INT          | PRIMARY KEY AUTO_INCREMENT |
| first_name     | VARCHAR(50)  | NOT NULL                   |
| last_name      | VARCHAR(50)  | NOT NULL                   |
| age            | INT          | CHECK(age >= 15)           |
| gender         | VARCHAR(10)  |                            |
| city           | VARCHAR(50)  |                            |
| email          | VARCHAR(100) | UNIQUE                     |
| marks          | DECIMAL(5,2) |                            |
| admission_date | DATE         | DEFAULT CURRENT_DATE       |

Insert **8 students** with realistic data.

Then:

* Display all students.
* Display only `first_name`, `marks`.
* Describe the table.
* Show all tables.
* Show all databases.

> ### THINGS TO REMEMBER

- _`DECIMAL(precision, scale)`_
    - _Precision (Total Digits): The maximum total number of digits that can be stored, both to the left and right of the decimal point. It ranges from 1 to 38 (depending on the database system). The default precision is usually 10._

    - _Scale (Decimal Digits): The number of digits that can be stored to the right of the decimal point. The scale must be less than or equal to the precision. The default scale is 0._

- `CURRENT_DATE() (or CURRENT_DATE)`: A built-in SQL function that returns the current system date.
---
<br/>

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS school_db;

-- Select database
USE school_db;

-- Create table
CREATE TABLE IF NOT EXISTS students (
	student_id INT AUTO_INCREMENT, 
	first_name VARCHAR(50) NOT NULL, 
	last_name VARCHAR(50) NOT NULL, 
	age INT CHECK(age >= 15), 
	gender VARCHAR(10), 
	city VARCHAR(50), 
	email VARCHAR(100) UNIQUE, 
	marks DECIMAL(5,2), 
	admission_date DATE DEFAULT (CURRENT_DATE),
	PRIMARY KEY (student_id)
);

-- Insert data into table
INSERT INTO students
(first_name, last_name, age, gender, city, email, marks)
VALUES 
('Ram', 'Suryavanshi', 23, 'male', 'Karsiya', 'ram@gmail.com', 68.92),
('Shyam', 'Sharma', 23, 'male', 'Karsiya', 'shyam@gmail.com', 68),
('Hari', 'Babu Rijal', 24, 'male', 'Biratnagar', 'hari@gmail.com', 50.01),
('Gopal', 'Basnet', 24, 'male', 'Kanepokhari', 'gopal@gmail.com', 55),
('Radha', 'Chaudhary', 22, 'female', 'Saptari', 'radha@gmail.com', 51),
('Sita', 'Karki', 21, 'female', 'Sunsari', 'sita@gmail.com', 55.55),
('Bishnu', 'Karki', 22, 'female', 'Sunsari', 'bishnu@gmail.com', 56),
('Shiva', 'Dahal', 23, 'male', 'Biratnagar', 'shiva@gmail.com', 75.88),
('Krishna', 'Yadav', 19, 'male', 'Ithari', 'maiya.yasodha@gmail.com', 80),
('Bhumika', 'Rai', 23, 'Female', 'Dharan', 'bhumi@gmail.com', 39),
('Sonam', 'Limbu', 22, 'Female', 'Dharan', 'limbunisonam@gmail.com', 70),
('Prasant', 'Chaudhary', 23, 'Male', 'Biratnagar', 'prasant@gmail.com', 35),
('Neha', 'Shah', 20, 'Female', 'Biratnagar', 'nehasha@gmail.com', 72),
('Anony', 'Mous', 20, NULL, NULL, NULL, 45);
/* Using NULL instead of Empty Strings (''): For optional fields like gender, city, email, and marks, it is usually better to insert NULL rather than empty strings so they properly trigger constraints or remain cleanly unassigned. */

-- Display all data
SELECT * FROM students;

-- Display required column only
SELECT first_name, marks FROM students;

-- Shows table structure or schema of table
DESCRIBE students;

-- List all tables
SHOW TABLES;

-- List all databases
SHOW DATABASES;
```

## END