> # Basic Terms

- `Database` is collection of data in a format that can be easily accessed (Digital).

- A software application used to manage our DB is called `DBMS(Database Management System)`

- **Types**
    - `Relational` : Data stored in tables. Example : ORACLE, MySQL etc
    - `Non-relational or NoSQL` : Data not stored in tables. Example : MongoDB

- `SQL(Structured Query Language)` is a programming language used ot interact with relational database. It is used to perform CRUD operations.

- `Table`(row x column)
    - `Columns`(Vetical : field, attributes, category)
    - `Rows`(Horizontal : actual data, tuples, entity

- **SQL Commmands Types**
    - `DDL`(Data Definition Language): create, alter, rename, truncate & drop
    - `DQL`(Data Query Language): select
    - `DML`(Data Manipulation Language): insert, update * delete
    - `DCL`(Data Control Language): Grant & revoke permission to users
    - `TCL`(Transaction Control Language): Start transaction, commit, rollback etc

- `Primary Key` : It is a column(or set of columns) in a table that uniquely identifies each row. (a unique ID). There is only 1 primary key and it should not NULL.
```sql
-- PRIMARY KEY(colName)

PRIMARY KEY (id); -- making id primary key

PRIMARY KEY (id, name) -- making combination of id and name as primary key
```

- `Foreign Key` : It is a column (or set of columns) in a table that refers to the primary key of another table. There can be multiple Foregin keys. Foreign Keys can have duplicate & null values.
```sql
CREATE TABLE dept (
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

CREATE TABLE teacher (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    dept_ID INT,
    FOREIGN KEY (dept_ID) references dept(id)
);
```

- `Cascading for Foreign Keys`
    - On Delete Cascade &rarr; When we create a foreign key using this option, it deletes the referencing rows in the child table when the referenced row is deleted in the parent table which has a primary key.

    - On Update Cascade &rarr; When we create a foreign key using UPDATE CASCADE the referencing rows are updated in the child table when the referenced row is updated in the parent table which has a primary key.

    ```sql
    CREATE TABLE student (
        id INT PRIMARY KEY,
        courseID INT,
        FOREIGN KEY(courseID) REFERENCES course(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE 
    );
    ```

- **Constraints** : SQL constraints are used to specify rules for data in a table.
    - `NOT NULL` : columns cannot have a null value.
    - `UNIQUE` : all values in column are different.
    - `PRIMARY KEY` : makes a column unique and not null but used only for one.

    - `DEFAULT` : Sets the default value of a column.
    ```sql
    CREATE TABLE temp (
        id INT,
        salary INT DEFAULT 20000;
    )
    ```

    - `CHECK` : It can limit the values allowed in a column.
    ```sql
    CREATE TABLE temp (
        age INT CHECK (age >= 18)
    );
    ```

- Add...