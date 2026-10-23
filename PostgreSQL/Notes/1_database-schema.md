# Database & Schema 

## Create and Drop database
```sql
-- Create a new database
CREATE DATABASE company_db;

-- Drop (delete) a database
DROP DATABASE company_db;
```

## Schemas (Namespaces)
```sql
-- Create a custom schema
CREATE SCHEMA sales;

-- Create a table inside a schema
CREATE TABLE sales.orders (
    order_id SERIAL PRIMARY KEY,
    amount NUMERIC(10, 2)
);
```

## Datatype and Constraints

### Core Datatypes

- Numeric: INT, BIGINT, NUMERIC(precision, scale), REAL

- Text: VARCHAR(n), TEXT

- Boolean: BOOLEAN (TRUE/FALSE)

- Date/Time: DATE, TIME, TIMESTAMP, TIMESTAMPTZ (with timezone)

- JSON: JSONB (binary JSON, indexable)

### Core Constraints 

- **NOT NULL** : _Prevents a column from accepting NULL values_ &rarr; `email VARCHAR(255) NOT NULL`

- **UNIQUE** : _Ensures all non-null values in a column (or group of columns) are distinct. Automatically creates a B-tree index._ &rarr; `username VARCHAR(50) UNIQUE`

- **PRIMARY KEY** : _Uniquely identifies each row. It is a combination of NOT NULL and UNIQUE. A table can only have one primary key._ &rarr; `id SERIAL PRIMARY KEY`

- **FOREIGN KEY** : _Enforces referential integrity between tables by linking to a primary or unique key in another table._ &rarr; `user_id INT REFERENCES users(id)`

- **CHECK** : _Evaluates a Boolean expression; the data is only accepted if the expression evaluates to TRUE or NULL._ &rarr; `price NUMERIC CHECK (price > 0)`

- **EXCLUDE** : _Guarantees that if any two rows are compared on specified columns using specified operators, not all comparisons will return true (useful for preventing overlapping date ranges via GiST indexes)._ &rarr; `EXCLUDE USING gist (tsrange(start, finish) WITH &&)`

## END