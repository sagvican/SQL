Normalization is one of the most important database design concepts. It is **not an SQL command**—it's a process of **organizing tables to reduce redundancy and improve data integrity**.

---

# What is Normalization?

Normalization is the process of:

* Eliminating duplicate data
* Organizing related data into separate tables
* Preventing insert, update, and delete anomalies
* Making the database easier to maintain

Instead of storing everything in one large table, you split the data into multiple related tables.

---

# Example: Unnormalized Table (Bad Design)

Imagine you create one table for everything:

| student_id | student_name | course | teacher | teacher_phone |
| ---------- | ------------ | ------ | ------- | ------------- |
| 1          | Alice        | SQL    | Ram     | 9800000001    |
| 1          | Alice        | Python | Hari    | 9800000002    |
| 2          | Bob          | SQL    | Ram     | 9800000001    |
| 3          | Charlie      | SQL    | Ram     | 9800000001    |

Problems:

* Teacher's phone number is repeated many times.
* If Ram's phone changes, you must update multiple rows.
* If you delete the last SQL student, you also lose information about Ram.

---

# Normalized Design

## Students

| student_id | student_name |
| ---------- | ------------ |
| 1          | Alice        |
| 2          | Bob          |
| 3          | Charlie      |

---

## Teachers

| teacher_id | teacher_name | phone      |
| ---------- | ------------ | ---------- |
| 1          | Ram          | 9800000001 |
| 2          | Hari         | 9800000002 |

---

## Courses

| course_id | course_name | teacher_id |
| --------- | ----------- | ---------- |
| 1         | SQL         | 1          |
| 2         | Python      | 2          |

---

## Enrollments

| student_id | course_id |
| ---------- | --------- |
| 1          | 1         |
| 1          | 2         |
| 2          | 1         |
| 3          | 1         |

Now:

* Teacher information is stored once.
* Student information is stored once.
* Course information is stored once.
* Relationships are handled through foreign keys.

---

# First Normal Form (1NF)

### Rule

Every column must contain **atomic (single) values**.

❌ Bad

| id | name  | subjects          |
| -- | ----- | ----------------- |
| 1  | Alice | SQL, Python, Java |

The `subjects` column contains multiple values.

---

✅ Good

| id | name  | subject |
| -- | ----- | ------- |
| 1  | Alice | SQL     |
| 1  | Alice | Python  |
| 1  | Alice | Java    |

Every cell contains only one value.

---

# Second Normal Form (2NF)

### Rule

* Must already satisfy **1NF**.
* Every non-key column must depend on the **entire primary key**, not just part of it.

Suppose the primary key is `(student_id, course_id)`.

❌ Bad

| student_id | course_id | student_name |
| ---------- | --------- | ------------ |
| 1          | 101       | Alice        |

`student_name` depends only on `student_id`, not on the whole composite key.

---

✅ Good

Create separate tables:

Students

| student_id | student_name |
| ---------- | ------------ |
| 1          | Alice        |

Enrollments

| student_id | course_id |
| ---------- | --------- |
| 1          | 101       |

---

# Third Normal Form (3NF)

### Rule

* Must satisfy **2NF**.
* No **transitive dependency**.

❌ Bad

| student_id | city      | zip_code |
| ---------- | --------- | -------- |
| 1          | Kathmandu | 44600    |

If `zip_code` depends on `city`, not directly on `student_id`, it's a transitive dependency.

---

✅ Good

Students

| student_id | city_id |
| ---------- | ------- |
| 1          | 2       |

Cities

| city_id | city      | zip_code |
| ------- | --------- | -------- |
| 2       | Kathmandu | 44600    |

---

# Boyce-Codd Normal Form (BCNF)

A stricter version of 3NF.

Rule:

> Every determinant must be a candidate key.

You'll mainly encounter BCNF in advanced database design or interviews. In everyday application development, designing up to **3NF** is usually sufficient.

---

# Fourth Normal Form (4NF)

Removes **multi-valued dependencies**.

Example:

One teacher teaches multiple subjects and multiple classrooms independently.

Instead of storing all combinations:

| teacher | subject | classroom |
| ------- | ------- | --------- |

Separate into:

* Teacher → Subject
* Teacher → Classroom

---

# Fifth Normal Form (5NF)

Deals with **join dependencies**.

Very rare in practice and mainly used for highly complex relational databases.

---

# How to Normalize a Database (Step-by-Step)

When designing a database:

1. Identify the entities (Students, Teachers, Courses, etc.).
2. Create one table for each entity.
3. Give every table a primary key.
4. Store each fact only once.
5. Use foreign keys to connect related tables.
6. Remove repeated groups (1NF).
7. Remove partial dependencies (2NF).
8. Remove transitive dependencies (3NF).

---

# Normalization Example

Suppose you're building a university database.

❌ One giant table:

| Student | Course | Teacher | Department | Phone |
| ------- | ------ | ------- | ---------- | ----- |

Normalize it into:

```
Students
---------
student_id (PK)
name

Teachers
---------
teacher_id (PK)
name
phone

Departments
-----------
department_id (PK)
department_name

Courses
-------
course_id (PK)
course_name
teacher_id (FK)
department_id (FK)

Enrollments
-----------
student_id (FK)
course_id (FK)
```

This design avoids duplicate data and keeps relationships clear.

---

# Interview Tip

When someone asks, **"Normalize this table,"** they usually expect you to:

1. Identify repeated or duplicate data.
2. Split the data into logical tables.
3. Add primary keys to each table.
4. Link the tables using foreign keys.
5. Explain how the new design satisfies 1NF, 2NF, and 3NF.

For most real-world applications, aiming for **Third Normal Form (3NF)** provides a good balance between data integrity and performance. Some high-performance systems intentionally **denormalize** parts of the database to speed up queries, but that's typically done after starting with a well-normalized design.


Here are normalization practice questions arranged from **easy → hard**. They focus on identifying problems and redesigning the database into **1NF, 2NF, and 3NF**.

---

# Question 1 - Student Subjects (1NF)

You are given the following table:

| student_id | student_name | subjects          |
| ---------- | ------------ | ----------------- |
| 1          | Alice        | SQL, Python, Java |
| 2          | Bob          | C++, Java         |
| 3          | Charlie      | SQL               |

### Tasks

1. Identify why the table is not in **1NF**.
2. Convert it to **1NF**.
3. Write the `CREATE TABLE` statements.
4. Insert the corrected data.
5. Display all students studying SQL.

---

# Question 2 - Student Contact Information (1NF)

Create a table named **students** with the following columns:

| student_id | name  | phone_numbers    |
| ---------- | ----- | ---------------- |
| 1          | Alice | 9801..., 9812... |
| 2          | Bob   | 9841...          |

### Tasks

* Explain why this violates 1NF.
* Design normalized tables.
* Insert sample data.
* Retrieve every phone number with its student.

---

# Question 3 - Course Enrollment (2NF)

You have:

| student_id | course_id | student_name | course_name |
| ---------- | --------- | ------------ | ----------- |

Composite primary key:

```text
(student_id, course_id)
```

### Tasks

1. Explain why this table violates **2NF**.
2. Normalize it.
3. Create the required tables.
4. Insert at least 8 records.
5. Join the tables to display student names and course names.

---

# Question 4 - Orders (2NF)

Design an online shopping database.

Current table:

| order_id | product_id | customer_name | product_name | quantity |

Primary Key:

```text
(order_id, product_id)
```

### Tasks

Normalize the table into separate tables.

Create:

* customers
* products
* orders
* order_items

Insert sample data.

Display complete order information using JOIN.

---

# Question 5 - Employee Department (3NF)

Current table:

| employee_id | employee_name | department_name | manager_name |

### Tasks

1. Explain why this violates **3NF**.
2. Create normalized tables.
3. Insert sample data.
4. Display employee with department and manager.

---

# Question 6 - University Database (3NF)

Current table:

| student | course | teacher | teacher_phone | department |

### Tasks

Normalize into separate tables.

Suggested tables:

* students
* teachers
* departments
* courses
* enrollments

Insert:

* 10 students
* 5 teachers
* 6 courses
* 15 enrollments

Display:

* Student
* Course
* Teacher
* Department

using JOIN.

---

# Question 7 - Hospital Management

Current table:

| patient | doctor | specialization | room | room_charge |

### Tasks

Normalize into:

* patients
* doctors
* specializations
* rooms
* admissions

Insert sample data.

Write JOIN queries.

---

# Question 8 - Library System

Current table:

| member | book | author | publisher | publisher_phone |

### Tasks

Normalize into:

* members
* authors
* publishers
* books
* borrow_records

Insert:

* 8 books
* 5 authors
* 5 publishers
* 10 borrow records

Display all borrowed books with author and publisher.

---

# Question 9 - Company Database

Current table:

| employee | project | department | manager | manager_phone |

### Tasks

Normalize into:

* employees
* departments
* managers
* projects
* employee_projects

Use foreign keys appropriately.

---

# Question 10 - Movie Database

Current table:

| movie | actor | director | genre | studio |

### Tasks

Normalize into:

* movies
* actors
* directors
* genres
* studios
* movie_actors

Insert realistic sample data.

Display:

* Movie
* Director
* Genre
* Actors

---

# Final Normalization Challenge

Design a **School Management System** from scratch.

Requirements:

The system should manage:

* Students
* Teachers
* Parents
* Classes
* Subjects
* Departments
* Attendance
* Exams
* Marks
* Fees

### Tasks

1. Identify all entities.
2. Design the database in **3NF**.
3. Create all tables.
4. Add appropriate:

   * PRIMARY KEY
   * FOREIGN KEY
   * UNIQUE
   * NOT NULL
   * CHECK
   * DEFAULT
5. Insert at least **8–10 records** into every table.
6. Write queries using:

   * `SELECT`
   * `WHERE`
   * `GROUP BY`
   * `HAVING`
   * Aggregate functions
   * All major `JOIN`s
   * Subqueries
   * Views
   * CTEs
   * Window functions

### Bonus

* Explain why your design satisfies **1NF**, **2NF**, and **3NF**.
* Identify any many-to-many relationships and show how you resolved them with junction tables (for example, `enrollments`, `borrow_records`, or `movie_actors`).

These exercises mirror the kind of normalization problems you'll encounter in database design courses, technical interviews, and real-world application development.
