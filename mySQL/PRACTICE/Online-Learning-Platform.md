An **Online Learning Platform (Learning Management System - LMS)** is one of the best real-world SQL projects because it combines **students, instructors, courses, enrollments, lessons, quizzes, assignments, certificates, payments, progress tracking, and analytics**. It closely resembles platforms like **Coursera, Udemy, edX, Khan Academy, Moodle, Canvas,** and **Google Classroom**.

---

# Online Learning Platform (Production-Level)

## Database

```sql
CREATE DATABASE OnlineLearningDB;
USE OnlineLearningDB;
```

---

# Entity Relationship Diagram (ERD)

```text
                           Categories
                                │
                                │
                            Courses
                                │
        ┌───────────────────────┼────────────────────────┐
        │                       │                        │
   Instructors             CourseSections          Enrollments
        │                       │                        │
        │                       │                        │
        └───────────────Lessons──────────────Students────┘
                                │
        ┌───────────────┬────────┼───────────┬────────────┐
        │               │        │           │            │
     Videos         Resources  Quizzes   Assignments  Discussions
        │               │        │           │            │
        │               │        │           │            │
        └───────────────┼────────┼───────────┴────────────┐
                        │        │                        │
                  QuizQuestions  AssignmentSubmissions    Comments
                        │
                   QuizAttempts
                        │
                   Certificates
                        │
                     Payments

Courses
   │
   ├────────CourseReviews
   ├────────CourseWishlist
   ├────────Coupons
   ├────────Announcements
   └────────Notifications
```

---

# 1. Categories

```sql
CREATE TABLE Categories (
    category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100) NOT NULL,
    description TEXT
);
```

Examples

| Category              |
| --------------------- |
| Programming           |
| Web Development       |
| Data Science          |
| Cybersecurity         |
| AI & Machine Learning |
| Business              |
| Design                |
| Marketing             |

---

# 2. Instructors

```sql
CREATE TABLE Instructors (
    instructor_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    bio TEXT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

# 3. Students

```sql
CREATE TABLE Students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    password_hash VARCHAR(255),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

# 4. Courses

```sql
CREATE TABLE Courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    category_id INT,
    instructor_id INT,
    title VARCHAR(200),
    description TEXT,
    price DECIMAL(10,2),
    difficulty ENUM(
        'Beginner',
        'Intermediate',
        'Advanced'
    ),
    language VARCHAR(50),
    created_at DATETIME,

    FOREIGN KEY(category_id)
        REFERENCES Categories(category_id),

    FOREIGN KEY(instructor_id)
        REFERENCES Instructors(instructor_id)
);
```

---

# 5. Course Sections

```sql
CREATE TABLE CourseSections (
    section_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT,
    section_title VARCHAR(150),
    section_order INT,

    FOREIGN KEY(course_id)
        REFERENCES Courses(course_id)
);
```

---

# 6. Lessons

```sql
CREATE TABLE Lessons (
    lesson_id INT PRIMARY KEY AUTO_INCREMENT,
    section_id INT,
    lesson_title VARCHAR(200),
    lesson_order INT,
    duration_minutes INT,

    FOREIGN KEY(section_id)
        REFERENCES CourseSections(section_id)
);
```

---

# 7. Videos

```sql
CREATE TABLE Videos (
    video_id INT PRIMARY KEY AUTO_INCREMENT,
    lesson_id INT,
    video_url VARCHAR(255),
    video_length INT,

    FOREIGN KEY(lesson_id)
        REFERENCES Lessons(lesson_id)
);
```

---

# 8. Resources

```sql
CREATE TABLE Resources (
    resource_id INT PRIMARY KEY AUTO_INCREMENT,
    lesson_id INT,
    resource_name VARCHAR(150),
    resource_url VARCHAR(255),

    FOREIGN KEY(lesson_id)
        REFERENCES Lessons(lesson_id)
);
```

---

# 9. Enrollments

```sql
CREATE TABLE Enrollments (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    course_id INT,
    enrollment_date DATETIME,
    progress_percent DECIMAL(5,2),
    completion_status ENUM(
        'In Progress',
        'Completed'
    ),

    FOREIGN KEY(student_id)
        REFERENCES Students(student_id),

    FOREIGN KEY(course_id)
        REFERENCES Courses(course_id)
);
```

---

# 10. Quizzes

```sql
CREATE TABLE Quizzes (
    quiz_id INT PRIMARY KEY AUTO_INCREMENT,
    lesson_id INT,
    quiz_title VARCHAR(150),
    total_marks INT,

    FOREIGN KEY(lesson_id)
        REFERENCES Lessons(lesson_id)
);
```

---

# 11. Quiz Questions

```sql
CREATE TABLE QuizQuestions (
    question_id INT PRIMARY KEY AUTO_INCREMENT,
    quiz_id INT,
    question TEXT,
    correct_answer VARCHAR(255),

    FOREIGN KEY(quiz_id)
        REFERENCES Quizzes(quiz_id)
);
```

---

# 12. Quiz Attempts

```sql
CREATE TABLE QuizAttempts (
    attempt_id INT PRIMARY KEY AUTO_INCREMENT,
    quiz_id INT,
    student_id INT,
    score DECIMAL(5,2),
    attempt_date DATETIME,

    FOREIGN KEY(quiz_id)
        REFERENCES Quizzes(quiz_id),

    FOREIGN KEY(student_id)
        REFERENCES Students(student_id)
);
```

---

# 13. Assignments

```sql
CREATE TABLE Assignments (
    assignment_id INT PRIMARY KEY AUTO_INCREMENT,
    lesson_id INT,
    title VARCHAR(150),
    due_date DATE,

    FOREIGN KEY(lesson_id)
        REFERENCES Lessons(lesson_id)
);
```

---

# 14. Assignment Submissions

```sql
CREATE TABLE AssignmentSubmissions (
    submission_id INT PRIMARY KEY AUTO_INCREMENT,
    assignment_id INT,
    student_id INT,
    submission_url VARCHAR(255),
    submitted_at DATETIME,
    grade DECIMAL(5,2),

    FOREIGN KEY(assignment_id)
        REFERENCES Assignments(assignment_id),

    FOREIGN KEY(student_id)
        REFERENCES Students(student_id)
);
```

---

# 15. Payments

```sql
CREATE TABLE Payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    enrollment_id INT,
    payment_method VARCHAR(50),
    amount DECIMAL(10,2),
    payment_status ENUM(
        'Pending',
        'Paid',
        'Refunded'
    ),
    payment_date DATETIME,

    FOREIGN KEY(enrollment_id)
        REFERENCES Enrollments(enrollment_id)
);
```

---

# 16. Certificates

```sql
CREATE TABLE Certificates (
    certificate_id INT PRIMARY KEY AUTO_INCREMENT,
    enrollment_id INT,
    certificate_code VARCHAR(100),
    issued_at DATETIME,

    FOREIGN KEY(enrollment_id)
        REFERENCES Enrollments(enrollment_id)
);
```

---

# 17. Course Reviews

```sql
CREATE TABLE CourseReviews (
    review_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT,
    student_id INT,
    rating INT,
    review TEXT,
    review_date DATETIME,

    FOREIGN KEY(course_id)
        REFERENCES Courses(course_id),

    FOREIGN KEY(student_id)
        REFERENCES Students(student_id)
);
```

---

# SQL Practice Questions

## Beginner (30)

1. Show all courses.
2. Display all students.
3. Show all instructors.
4. Find beginner courses.
5. Display completed enrollments.
6. Show all quizzes.
7. Display all assignments.
8. Show all certificates.
9. Count students.
10. Count instructors.
11. Count courses.
12. Count enrollments.
13. Show course reviews.
14. Display paid enrollments.
15. Find free courses.
16. Show courses costing more than $100.
17. Display lessons longer than 30 minutes.
18. Show quizzes with total marks greater than 50.
19. Display today's enrollments.
20. Show students without enrollments.
21. Display assignment submissions.
22. Show resources.
23. Display videos.
24. Show completed certificates.
25. Display payment history.
26. Show advanced courses.
27. Display all categories.
28. Show courses by language.
29. Find courses without reviews.
30. Show all lessons.

---

# Intermediate (50)

### JOIN Practice

```sql
SELECT
s.first_name,
c.title,
i.first_name AS instructor
FROM Enrollments e
JOIN Students s
ON e.student_id = s.student_id
JOIN Courses c
ON e.course_id = c.course_id
JOIN Instructors i
ON c.instructor_id = i.instructor_id;
```

Practice:

* Student + Enrollments
* Course + Instructor
* Course + Lessons
* Lesson + Quizzes
* Quiz + Attempts
* Assignment + Submission
* Course + Reviews
* Enrollment + Payment
* Enrollment + Certificate
* Complete student progress report

---

# GROUP BY Practice

* Students by course
* Revenue by course
* Revenue by category
* Courses by instructor
* Quiz attempts by student
* Average quiz score by course
* Course reviews by rating
* Payments by method
* Certificates by month
* Enrollments by month

---

# HAVING Practice

Find:

* Courses with more than 1,000 students.
* Instructors teaching more than 20 courses.
* Students enrolled in more than 10 courses.
* Courses with an average rating above 4.8.
* Categories with more than 100 courses.

---

# Advanced (50)

## Subqueries

Find:

* Highest-rated course.
* Most popular course.
* Student with the highest average quiz score.
* Instructor earning the most revenue.
* Course with the highest completion rate.
* Students without certificates.
* Courses without enrollments.
* Most reviewed course.
* Highest-paying student.
* Most active instructor.

---

# Window Functions

```sql
SELECT
course_id,
COUNT(*) AS enrollments,
RANK() OVER(
ORDER BY COUNT(*) DESC
) AS course_rank
FROM Enrollments
GROUP BY course_id;
```

Practice:

* Rank courses by enrollments.
* Rank instructors by revenue.
* Running total of monthly enrollments.
* Student ranking by average score.
* Monthly revenue trend.
* Top categories by enrollments.
* Course completion leaderboard.

---

# Transaction Practice

### Enroll in a Course

```sql
START TRANSACTION;

INSERT INTO Enrollments(
student_id,
course_id,
enrollment_date,
progress_percent,
completion_status
)
VALUES(
12,
5,
NOW(),
0,
'In Progress'
);

COMMIT;
```

### Complete a Course

```sql
START TRANSACTION;

UPDATE Enrollments
SET progress_percent=100,
completion_status='Completed'
WHERE enrollment_id=100;

INSERT INTO Certificates(
enrollment_id,
certificate_code,
issued_at
)
VALUES(
100,
'CERT-2026-100',
NOW()
);

COMMIT;
```

---

# Stored Procedure Challenges

Create procedures to:

* Register a student
* Create a course
* Enroll a student
* Add a lesson
* Create a quiz
* Submit an assignment
* Calculate course progress
* Generate certificates
* Process course payments
* Generate instructor revenue reports

---

# Trigger Challenges

Create triggers to:

* Prevent duplicate course enrollments.
* Automatically issue a certificate after course completion.
* Update course ratings after new reviews.
* Prevent negative course prices.
* Log course updates.
* Audit payment changes.
* Update enrollment progress automatically.

---

# Real-World Business Reports

Write SQL queries to generate:

1. Top 10 most popular courses.
2. Top instructors by revenue.
3. Monthly enrollments.
4. Course completion rates.
5. Student progress report.
6. Quiz performance analysis.
7. Assignment submission statistics.
8. Revenue by category.
9. Revenue by instructor.
10. Average course rating.
11. Certificate issuance report.
12. Student engagement report.
13. Most active students.
14. Best-selling courses.
15. Instructor performance report.
16. Learning time analysis.
17. Payment collection report.
18. Course analytics dashboard.
19. Student success dashboard.
20. Executive dashboard showing students, instructors, courses, enrollments, revenue, certificates, reviews, and completion rates.

---

# Production-Level Extensions

To make the platform comparable to **Coursera**, **Udemy**, or **Moodle**, add:

* `LearningPaths`
* `CoursePrerequisites`
* `LiveClasses`
* `ClassSchedules`
* `DiscussionForums`
* `ForumPosts`
* `ForumReplies`
* `Notifications`
* `Messages`
* `Bookmarks`
* `Wishlists`
* `Coupons`
* `Subscriptions`
* `Organizations`
* `Teams`
* `SkillAssessments`
* `Achievements`
* `Badges`
* `VideoWatchHistory`
* `LessonProgress`
* `ExamProctoring`
* `AuditLogs`

This schema covers nearly every major SQL concept—from normalization and CRUD operations to complex joins, CTEs, window functions, transactions, triggers, stored procedures, indexing, reporting, and analytics—while reflecting the architecture of a modern online learning platform.
