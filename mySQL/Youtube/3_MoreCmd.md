## WHERE clause
- To define some conditions.

```sql
/*
SELECT col1, col2 FROM table_name
WHERE conditions;
*/

SELECT * FROM user WHERE
age >= 18;
```

- `Where clause using operators.`
    - `Arithmetic` : +, -, *, /, %(Modulus)
    - `Comparison` : =, !=, >, >=, <, <=
    - `Logical` : AND, OR, NOT, IN, BETWEEN, ALL, LIKE, ANY
    - `Bitwise` : &(Bitwise AND), |(Bitwise OR)

```sql
SELECT *
FROM user
-- AND : All true for true
WHERE  gender = 'male' AND age >= 18;

-- BETWEEN : Selects for a given range
WHERE age BETWEEN 20 AND 25;

-- IN : matches any value in the list
WHERE city IN ('Biratnagar', 'Kathmandu');

-- NOT : to negate the given condition
WHERE city NOT IN ("Biratnagar", "kathandu");
```

## Limit Clause
- Sets an upper limit on number of(typles)rows to be returned

```sql
-- SELECT col1, col2 FROM table_name LIMIT number;
SELECT * FROM user LIMIT 3; 
```

```sql
SELECT name
FROM user
WHERE age > 18
LIMIT 3;
```

## Order By Clause
- To sort in ascending(ASC) or descending(DESC) order

```sql
-- SELECT col1, col2 FROM table_name ORDER BY col_name ASC;
SELECT * FROM user
ORDER BY colName ASC; -- By default ASC and so we can skip it
```

## Aggregate Functions
- Aggregate functions perform a calculations on a set of values, and return a single value.
    - COUNT(), MAX(), MIN(), SUM(),AVG() etc

```sql
-- SELECT MAX(col) FROM table_name;
SELECT MAX(age) FROM user; -- Get maximum age(row) from the user table.
```

## Group By Clause
- Groups rows that have the same values into summary rows. It collects data from multiple records and groups the result by one or more column.

- Generally we use group by with some aggregation function.

```sql
-- Count number of user in each city

-- SELECT city
SELECT city, COUNT(name)
FROM user
GROUP BY city; -- Add whatever col was selected here expect for aggregate function
```

### EXAMPLE
- Question : Write the query to find avg age in each city in ascending order also group them.

```sql
SELECT city AVG(age)
FROM user
GROUP BY city;
ORDER BY city ASC
```

## HAVING clause
- Similar to Where i.e. applies some condition on rows. Used when we want to apply any condition after grouping.

```sql
-- Count number of students in each city where max marks cross 90

SELECT count(name), city
FROM user
GROUP BY city
HAVING MAX(marks) > 90;
```

## Joins
- Use to combine rows from two or more tables, based on a related column between them.

- Types
    - Inner Join
    - Outer Joins
        - left Join
        - Right Join
        - Full join

`INNER JOIN` : returns records that have matching values in both tables.
```sql
-- SYNTAX
SELECT column(s)
FROM tableA
INNER JOIN tableB
ON tableA.col_name = tableB.col_name;
```

`OUTER JOIN`
- `Left Join` : returns all record from the left table and the matched records from the right table.

```sql 
-- SYNTAX
SELECT column
FROM tableA as s -- making alias 
LEFT JOIN tableB
ON s.col_name = tableB.col_name;
```

- `Right Join` : returns all records from the right table, and the matched records from the left table.

```sql
-- SYNTAX
SELECT column(or *)
FROM tableA
RIGHT JOIN tableB
ON tableA.col_name = tableB.col_name;
```

- `Full Join` : returns all records when there is a match in either left or right table.

```sql
-- SYNTAX : LEFT-JOIN UNION RIGHT-JOIN
SELECT * FROM tableA
LEFT JOIN tableB
ON tableA.col_name = tableB.col_name
UNION
SELECT * FROM tableA
RIGHT JOIN tableB
ON tableA.col_name = tableB.col_name;
```
```sql
-- Example
SELECT * FROM student as a
LEFT JOIN course as b
ON a.id = b.id
UNION
SELECT * FROM student as a
RIGHT JOIN course as b
ON a.id = b.id;
```

`Exclusive Join`
- `Left Exclusive Join & Right Exclusive Join`
```sql
SELECT *
FROM student as a
LEFT JOIN course as b -- replace LEFT to RIGHT for right exclusive join
ON a.id = b.id
-- comment any below before exexuting
WHERE b.id IS NULL; -- left exclusive join
WHERE a.id IS NULL; --- right exclusive join
```

- `Full Exclusive Join`

- `Self Join`
- It is a regular join but the table is joined with itself.

```sql
SELECT column
FROM tableA as a
JOIN tableA as b
ON a.col_name = b.col_name;
```


## UNION
- It is used to combine the result-set of two or more SELECT statements. Gives UNIQUE records.

- TO use it;
    - every SELECT should have same no. of columns.
    - columns must have similar data types
    - columns in every SELECT should be in same order

```sql
-- SYNTAX
SELECT column FROM tableA -- column or columns or *
UNION
SELECT column FROM tableB
```

- `UNION ALL`

## SQL sub quries
- A subquery or inner query or a nested query is a query within another SQL query. It involves 2 select statements.

```sql
-- SYNTAX
SELECT column
FROM table_name
WHERE col_name operator
(subquery); 
```

- Example from WHERE : Get names of all students who scored more than class average.
    - Step 1 : Find the avg of class.
    - Step 2 : Find the names of students with marks > avg

```sql
SELECT AVG(marks) FROM student;
SELECT name FROM student WHERE marks > 87;
-- Problem might arise if average changes. In such case we need dynamic value and therefore subqueries is used.
```

```sql
SELECT name, marks FROM student
WHERE marks > (SELECT AVG(marks) FROM student);
```

- Example from FROM : find the max marks from the student of brt.
    - 1 : Find the student of brt.
    - 2 : Find their max marks using the sublist in step 1.

```sql
SELECT MAX(marks) FROM (SELECT * FROM student WHERE city = 'brt')
```

## MySQL Views
- A view is a virtual table based on the result-set of an SQL statement.

```sql
CREATE VIEW view1 AS 
SELECT rollNo, name FROM student;

SELECT * FROM view1;
```

```sql
-- To drop view
DROP VIEW view1
```

## END