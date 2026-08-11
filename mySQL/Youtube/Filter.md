> # Filtering

## WHERE
```sql
-- Display student older than 21
SELECT *
FROM student
WHERE age > 21;
```

```sql
-- Multiple Conditions : AND, OR, IN
SELECT *
FROM students
WHERE age > 20 AND age < 30;
-- student older than 20 and younger than 30:
```
```sql
SELECT *
FROM students
WHERE age IN (19, 30);
```