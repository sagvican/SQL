> # WHERE CLAUSE, OPERATORS, & FILTERING

## WHERE
```sql
SELECT *
FROM table_name
WHERE condition;
```

## OPERATORS

### COMPARASION(=, !=, <>, >, <, >=, <=)

```sql
SELECT *
FROM students
WHERE marks >= 80;
```

### LOGICAL OPERATORS(AND, OR, NOT)

```sql
-- AND
SELECT *
FROM table_name
WHERE condition1
AND condition2;
```

```sql
-- OR
SELECT *
FROM table_name
WHERE condition1
OR condition2;
```

```sql
-- NOT
SELECT *
FROM table_name
WHERE NOT condition;
```

## BETWEEN

```sql
SELECT *
FROM table_name
WHERE col_name BETWEEN value1 AND value2;
```

## IN

```sql
SELECT *
FROM table_name
WHERE col_name IN (value1, value2, value3);
```

## LIKE

```sql
-- Starts With
SELECT *
FROM table_name
WHERE col_name LIKE 'A%';
```

```sql
-- Ends With
SELECT *
FROM table_name
WHERE col_name LIKE '%A';
```

```sql
-- Contains
SELECT *
FROM table_name
WHERE col_name LIKE '%A%';
```

```sql
-- Single Character
SELECT *
FROM table_name
WHERE col_name LIKE '_A%';
```

## NULL

```sql
-- IS NULL
SELECT *
FROM table_name
WHERE col_name IS NULL;
```

```sql
-- IS NOT NULL
SELECT *
FROM table_name
WHERE col_name IS NOT NULL;
```
<br/>

---
> # QUESTION 2

Using the **students** table:

Write queries to:

1. Find students older than 20.
2. Find students younger than or equal to 20.
3. Find students from Biratnagar.
4. Find students NOT from Ithari.
5. Find students whose marks are between 70 and 90.
6. Find students whose city is Ithari, Dharan or kanepokhari.
7. Find students whose email is NULL.
8. Find students whose name starts with "A".
9. Ends with "m".
10. Contains "an".
---
<br/>

```sql
USE school_db;

-- 1. Find students older than 20.
SELECT * FROM students
WHERE age > 20;

-- 2. Find students younger than or equal to 20.
SELECT * FROM students
WHERE age <= 20;

-- 3. Find students from Biratnagar.
SELECT * FROM students
WHERE city = 'Biratnagar';

-- 4. Find students NOT from Ithari.
SELECT * FROM students
WHERE city != 'Ithari';

-- 5. Find students whose marks are between 70 and 90.
SELECT * FROM students
WHERE marks BETWEEN 70 AND 90;

-- 6. Find students whose city is Ithari, Dharan or kanepokhari.
SELECT * FROM students
WHERE city IN ('Ithari', 'Dharan', 'kanepokhari');

-- 7. Find students whose email is NULL.
SELECT * FROM students
WHERE email IS NULL;

-- 8. Find students whose name starts with "A".
SELECT * FROM students
WHERE first_name LIKE 'A%';

-- 9. Ends with "m".
SELECT * FROM students
WHERE first_name LIKE '%m';

-- 10. Contains "an".
SELECT * FROM students
WHERE first_name LIKE '%an%';
```

## END