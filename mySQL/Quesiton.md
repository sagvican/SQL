> # SQL Practice Set

# Question 9 - Constraints

Create a table named **teachers** with:

* PRIMARY KEY
* UNIQUE email
* CHECK salary > 30000
* DEFAULT department
* FOREIGN KEY to another table (optional)

Insert valid and invalid records to test constraints.

---

# Question 10 - UNION

Create another table:

**graduates**

Insert 5 students.

Now:

* Display names from both tables using UNION.
* Display all names including duplicates using UNION ALL.

---

# Question 11 - Subqueries

Write queries to:

* Find students scoring above average.
* Find the student with highest marks.
* Find students from the same city as student ID 1.
* Find students enrolled in the most popular course.

---

# Question 12 - EXISTS, ANY & ALL

Using students and enrollments:

Write queries using:

* EXISTS
* NOT EXISTS
* ANY
* ALL

---

# Question 13 - CASE

Display:

```
90+  -> A+
80+  -> A
70+  -> B
60+  -> C
Else -> Fail
```

using CASE.

---

# Question 14 - Views

Create a view named:

```
top_students
```

containing students scoring above 80.

Query the view.

Delete the view.

---

# Question 15 - Indexes

Create:

* Index on city
* Unique index on email

Then remove both indexes.

---

# Question 16 - Transactions

Perform:

* START TRANSACTION
* Insert two students.
* Update one student.
* Delete another.
* Rollback.
* Repeat using Commit.
* Create a Savepoint.
* Rollback to Savepoint.

---

# Question 17 - CTE

Using a CTE:

* Display students older than average age.
* Find students scoring above average.

---

# Question 18 - Recursive CTE

Generate numbers:

```
1
2
3
...
20
```

using a recursive CTE.

---

# Question 19 - Window Functions

Using students table:

Display:

* ROW_NUMBER()
* RANK()
* DENSE_RANK()
* LAG()
* LEAD()
* Average marks by city using PARTITION BY.

---

# Question 20 - Stored Procedure

Create a procedure that:

* Displays all students.
* Displays students above a given mark.
* Displays students from a given city.

Execute each procedure.

---

# Question 21 - Function

Create a function that:

* Returns grade from marks.
* Returns square of a number.
* Returns pass/fail.

Call each function.

---

# Question 22 - Trigger

Create a table:

```
student_logs
```

Whenever a new student is inserted into students:

Automatically insert:

* Student ID
* Student Name
* Current Timestamp

into the log table.

---

# Question 23 - Event

Create an event that:

Runs every day and:

* Sets inactive students' status to `'Expired'`.
* Or deletes logs older than 30 days.

---

# Question 24 - User Management

Create a new database user.

Grant:

* SELECT
* INSERT
* UPDATE

Revoke UPDATE.

Finally delete the user.

---

# Final Challenge (Mini Project)

Create a complete **University Management System** with these tables:

* departments
* teachers
* students
* courses
* enrollments
* exams
* attendance

Requirements:

* Use all major constraints (`PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `CHECK`, `DEFAULT`, `AUTO_INCREMENT`).
* Insert at least **8–10 records** into each table.
* Write queries using:

  * `SELECT`
  * `WHERE`
  * `ORDER BY`
  * `LIMIT`
  * `GROUP BY`
  * `HAVING`
  * All aggregate functions
  * Every type of `JOIN`
  * `UNION`
  * Subqueries
  * `CASE`
  * `VIEW`
  * `INDEX`
  * `CTE`
  * Recursive `CTE`
  * Window functions
  * Transactions
  * Stored procedures
  * Functions
  * Triggers
  * Events

Completing these 24 exercises plus the final project will give you hands-on practice with nearly all of the SQL topics commonly covered in courses, coding interviews, and real-world database development.
