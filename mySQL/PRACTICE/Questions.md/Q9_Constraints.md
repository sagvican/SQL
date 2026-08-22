> # Constraints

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

# Question 9

Create a table named **teachers** with:

* PRIMARY KEY
* UNIQUE email
* CHECK salary > 30000
* DEFAULT department
* FOREIGN KEY to another table (optional)

Insert valid and invalid records to test constraints.

---

```sql
USE school_db;

-- Optional
CREATE TABLE departments (
	d_ID INT,
	department VARCHAR(50),
	PRIMARY KEY (d_ID)
);

INSERT INTO departments
(d_ID, department)
VALUES 
(501, 'Science'),
(502, 'Management'),
(503, 'Humanities');

-- Answer
CREATE TABLE teachers (
	t_id INT PRIMARY KEY,
	email VARCHAR(50) UNIQUE,
	salary INT CHECK (salary > 30000),
	d_ID INT DEFAULT 502,
	FOREIGN KEY (d_ID)
	REFERENCES departments(d_ID)
);

INSERT INTO teachers 
(t_id, email, salary, d_ID)
VALUES 
(601, 'bijaya@gmail.com', 32000, 501),
(602, 'mndas@gmail.com', 40000, 503),
(603, 'manju@gmail.com', 35000, DEFAULT),
(604, 'mira@gmail.com', 40000, 503);

-- View : OPTIONAL
SELECT t_id as ID, email, salary, department
FROM teachers
INNER JOIN departments
    ON teachers.d_ID = departments.d_ID;
```