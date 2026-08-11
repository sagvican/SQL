A **Student Management System** is one of the best SQL practice projects because it covers almost every SQL concept (CRUD, joins, aggregation, subqueries, views, etc.).

## Database Schema

### Students Table

```sql
CREATE TABLE Students (
    student_id INT PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    gender VARCHAR(10),
    birth_date DATE,
    email VARCHAR(100),
    phone VARCHAR(20)
);
```

### Courses Table

```sql
CREATE TABLE Courses (
    course_id INT PRIMARY KEY,
    course_name VARCHAR(100),
    credits INT
);
```

### Teachers Table

```sql
CREATE TABLE Teachers (
    teacher_id INT PRIMARY KEY,
    teacher_name VARCHAR(100),
    department VARCHAR(100)
);
```

### Enrollments Table

```sql
CREATE TABLE Enrollments (
    enrollment_id INT PRIMARY KEY,
    student_id INT,
    course_id INT,
    teacher_id INT,
    semester VARCHAR(20),
    grade CHAR(2),

    FOREIGN KEY (student_id) REFERENCES Students(student_id),
    FOREIGN KEY (course_id) REFERENCES Courses(course_id),
    FOREIGN KEY (teacher_id) REFERENCES Teachers(teacher_id)
);
```

---

# Sample Data

### Students

```sql
INSERT INTO Students VALUES
(1,'Alice','Johnson','Female','2002-03-15','alice@email.com','9800000001'),
(2,'Bob','Smith','Male','2001-07-20','bob@email.com','9800000002'),
(3,'Charlie','Brown','Male','2003-01-11','charlie@email.com','9800000003'),
(4,'Diana','Wilson','Female','2002-09-10','diana@email.com','9800000004');
```

### Courses

```sql
INSERT INTO Courses VALUES
(101,'Database Systems',3),
(102,'Web Development',4),
(103,'Operating Systems',3),
(104,'Networking',3);
```

### Teachers

```sql
INSERT INTO Teachers VALUES
(1,'John Miller','Computer Science'),
(2,'Sarah White','Computer Science');
```

### Enrollments

```sql
INSERT INTO Enrollments VALUES
(1,1,101,1,'Spring','A'),
(2,1,102,2,'Spring','B+'),
(3,2,101,1,'Spring','A-'),
(4,3,103,2,'Fall','B'),
(5,4,104,1,'Fall','A');
```

---

# Beginner Practice Questions

### 1. Show all students

```sql
SELECT * FROM Students;
```

---

### 2. Show only names

```sql
SELECT first_name,last_name
FROM Students;
```

---

### 3. Find female students

```sql
SELECT *
FROM Students
WHERE gender='Female';
```

---

### 4. Find students born after 2002

```sql
SELECT *
FROM Students
WHERE birth_date > '2002-01-01';
```

---

### 5. Sort students alphabetically

```sql
SELECT *
FROM Students
ORDER BY first_name;
```

---

# Intermediate Practice

### 6. Count students

```sql
SELECT COUNT(*) AS TotalStudents
FROM Students;
```

---

### 7. Count students by gender

```sql
SELECT gender,
COUNT(*) AS Total
FROM Students
GROUP BY gender;
```

---

### 8. Find all courses

```sql
SELECT *
FROM Courses;
```

---

### 9. Find students enrolled in Database Systems

```sql
SELECT s.first_name,
       s.last_name,
       c.course_name
FROM Students s
JOIN Enrollments e
ON s.student_id=e.student_id
JOIN Courses c
ON e.course_id=c.course_id
WHERE c.course_name='Database Systems';
```

---

### 10. Show student, course, teacher

```sql
SELECT
s.first_name,
c.course_name,
t.teacher_name
FROM Students s
JOIN Enrollments e
ON s.student_id=e.student_id
JOIN Courses c
ON e.course_id=c.course_id
JOIN Teachers t
ON e.teacher_id=t.teacher_id;
```

Example result:

| Student | Course            | Teacher     |
| ------- | ----------------- | ----------- |
| Alice   | Database Systems  | John Miller |
| Alice   | Web Development   | Sarah White |
| Bob     | Database Systems  | John Miller |
| Charlie | Operating Systems | Sarah White |
| Diana   | Networking        | John Miller |

---

# Advanced Practice

### Students taking more than one course

```sql
SELECT student_id,
COUNT(*) AS TotalCourses
FROM Enrollments
GROUP BY student_id
HAVING COUNT(*) > 1;
```

---

### Highest number of enrollments

```sql
SELECT course_id,
COUNT(*) AS TotalStudents
FROM Enrollments
GROUP BY course_id
ORDER BY TotalStudents DESC;
```

---

### Students with grade A

```sql
SELECT s.first_name,
c.course_name
FROM Students s
JOIN Enrollments e
ON s.student_id=e.student_id
JOIN Courses c
ON c.course_id=e.course_id
WHERE e.grade='A';
```

---

### Students not enrolled in any course

```sql
SELECT *
FROM Students
WHERE student_id NOT IN
(
SELECT student_id
FROM Enrollments
);
```

---

# Challenge Exercise

Try to answer these without looking at the solution:

1. Show all students enrolled in **Web Development**.
2. Count how many students are in each course.
3. Find the teacher teaching the most students.
4. Show students with grades **A** or **A-**.
5. Find courses with **no enrolled students**.
6. Display each student's total number of courses.
7. List the top 3 students by number of enrollments.
8. Find the average number of students per course.
9. Show every teacher and the courses they teach.
10. Create a report showing: **Student Name | Course | Teacher | Semester | Grade**.

This small project lets you practice `SELECT`, `WHERE`, `ORDER BY`, `GROUP BY`, `HAVING`, `JOIN`, `COUNT`, `AVG`, `SUBQUERY`, and reporting queries. Once you're comfortable with it, you can extend it by adding tables such as `Departments`, `Attendance`, `Exams`, `Fees`, and `Results` to simulate a real-world student management system.
