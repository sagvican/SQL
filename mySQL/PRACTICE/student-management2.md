Excellent. Here's a **complete SQL practice roadmap** where each level builds on the previous one. By the end, you'll have a realistic Student Management System database and enough practice to become confident with SQL.

# Phase 1: Build the Database

## Step 1: Create the Database

```sql
CREATE DATABASE StudentManagement;

USE StudentManagement;
```

---

## Step 2: Create Tables

Create these tables in order:

```
Students
Teachers
Departments
Courses
Enrollments
Exams
Results
Attendance
Fees
```

### Relationship Diagram

```text
Departments
     │
     │
Teachers──────────────┐
                      │
                      │
Courses────────────Enrollments────────Students
                      │
        ┌─────────────┴────────────┐
        │                          │
     Attendance                 Results
                                    │
                                 Exams

Students ───────────── Fees
```

---

# Phase 2: Insert Sample Data

Insert at least

* 20 students
* 8 teachers
* 5 departments
* 10 courses
* 50 enrollments
* 100 attendance records
* 40 exam results
* 20 fee records

---

# Phase 3: Beginner (50 Questions)

## SELECT

### Question 1

Display all students.

```sql
SELECT * FROM Students;
```

---

### Question 2

Display only student names.

```sql
SELECT first_name,last_name
FROM Students;
```

---

### Question 3

Show student emails.

---

### Question 4

Display all departments.

---

### Question 5

Show all teachers.

---

### Question 6

Display only course names.

---

### Question 7

Sort students by first name.

---

### Question 8

Sort students by birth date.

---

### Question 9

Show top 5 students.

---

### Question 10

Display distinct genders.

---

# Phase 4: WHERE Practice (40 Questions)

Example

Find male students.

```sql
SELECT *
FROM Students
WHERE gender='Male';
```

Now solve

* Female students
* Born after 2002
* Born before 2000
* Students named Alice
* Students from Kathmandu
* Email ending with gmail.com
* Phone starting with 98
* Student ID > 10
* Course credits > 3
* Teacher department = Computer Science

---

# Phase 5: Aggregate Functions

Practice

```sql
COUNT()

SUM()

AVG()

MAX()

MIN()
```

Questions

Count students.

```sql
SELECT COUNT(*)
FROM Students;
```

Then answer

* Count teachers
* Count departments
* Count courses
* Average credits
* Highest credits
* Lowest credits
* Total fees
* Average fee
* Highest fee
* Lowest fee

---

# Phase 6: GROUP BY

Question

Students by gender

```sql
SELECT gender,
COUNT(*)
FROM Students
GROUP BY gender;
```

Practice

* Students by city
* Courses by department
* Teachers by department
* Average fee by department
* Average marks by subject
* Students by course
* Revenue by month
* Attendance by date

---

# Phase 7: HAVING

Question

Departments with more than 5 students

```sql
SELECT department_id,
COUNT(*)
FROM Students
GROUP BY department_id
HAVING COUNT(*)>5;
```

Practice

* Courses with over 20 students
* Teachers teaching more than 3 courses
* Students enrolled in more than 5 courses
* Average marks over 80

---

# Phase 8: JOIN (Very Important)

## Question

Show Student Name + Course Name

```sql
SELECT
s.first_name,
c.course_name
FROM Students s
JOIN Enrollments e
ON s.student_id=e.student_id
JOIN Courses c
ON c.course_id=e.course_id;
```

Practice

* Student + Teacher
* Student + Department
* Teacher + Department
* Teacher + Course
* Student + Grade
* Student + Fee
* Student + Attendance

---

# Phase 9: Multi-table JOIN

Example

```sql
SELECT
s.first_name,
c.course_name,
t.teacher_name,
r.grade
FROM Students s
JOIN Enrollments e
ON s.student_id=e.student_id
JOIN Courses c
ON e.course_id=c.course_id
JOIN Teachers t
ON c.teacher_id=t.teacher_id
JOIN Results r
ON s.student_id=r.student_id;
```

---

# Phase 10: Subqueries

Question

Students scoring above average.

```sql
SELECT *
FROM Results
WHERE marks>(
SELECT AVG(marks)
FROM Results
);
```

Practice

* Highest marks
* Second highest marks
* Third highest marks
* Students below average
* Teachers above average salary
* Courses with above-average enrollment

---

# Phase 11: Window Functions

Question

Rank students.

```sql
SELECT
student_id,
marks,
RANK() OVER(ORDER BY marks DESC)
FROM Results;
```

Practice

* ROW_NUMBER
* DENSE_RANK
* LAG
* LEAD
* Running Total
* Running Average
* Top 3 students in each course

---

# Phase 12: Views

```sql
CREATE VIEW StudentReport AS
SELECT
s.first_name,
c.course_name,
r.marks
FROM Students s
JOIN Results r
ON s.student_id=r.student_id
JOIN Courses c
ON r.course_id=c.course_id;
```

Practice

* Teacher Report
* Fee Report
* Attendance Report
* Grade Report

---

# Phase 13: Stored Procedures

```sql
DELIMITER $$

CREATE PROCEDURE ShowStudents()
BEGIN
SELECT * FROM Students;
END $$

DELIMITER ;
```

Practice

* Search Student
* Add Student
* Delete Student
* Update Student

---

# Phase 14: Triggers

```sql
CREATE TRIGGER before_student_insert
BEFORE INSERT
ON Students
FOR EACH ROW
SET NEW.created_at = NOW();
```

Practice

* Audit delete
* Audit update
* Attendance log
* Fee payment log

---

# Phase 15: Capstone Project

Build a complete **Student Management System** with:

* Student registration
* Teacher management
* Course management
* Enrollment
* Attendance tracking
* Examination
* Results
* Fees
* Dashboard reports

---

## Final Challenge (20 Real-World Queries)

1. Find the student with the highest average marks.
2. List students who have never missed a class.
3. Find the most popular course.
4. Show the teacher teaching the largest number of students.
5. Calculate the pass percentage for each course.
6. Display the top 5 students by GPA.
7. Find students with unpaid fees.
8. List courses with no enrollments.
9. Show monthly fee collections.
10. Find students enrolled in more than 3 courses.
11. Find the highest scorer in each course.
12. Show attendance percentage for every student.
13. Identify students who failed more than one subject.
14. Display departments ranked by average student marks.
15. Find teachers whose students have the highest average grades.
16. Show students enrolled in all available courses.
17. Calculate cumulative GPA using window functions.
18. Generate a transcript report for each student.
19. Detect duplicate student records based on email or phone.
20. Create a dashboard query showing total students, teachers, courses, enrollments, and average marks in a single result.

Following this roadmap gives you hands-on practice with nearly every major SQL concept—from basic queries to advanced analytics—using a realistic database structure.
