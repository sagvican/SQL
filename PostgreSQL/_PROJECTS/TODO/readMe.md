## .env
```
PORT=5000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=pern_todo
DB_PASSWORD=passwd
DB_PORT=5432
# (Alternatively, if you use a cloud database like Neon, Supabase, or Render, you can use a single DATABASE_URL string instead)
```

## Use Below(Package.json) 
This nodejs built-in feature will auto restarts and also loads env variables. Also You don't need to load/import in entry file.

```json
{
    "scripts": {
        "dev": "node --watch --env-file=.env src/index.js"
    }
}
```

# Postgres Commands
```bash
# Enter postgresql cli
sudo -u postgres psql # fefora linux
```

```bash
\l # lists all database in postgresql

\c # move inside database

\dt # display table

```
---
## When database is created
```bash
psql -U postgres -d db_name -f path/to/your_file.sql

# If you are using the default Fedora postgres system user
sudo -u postgres psql -d db_name -f /path/to/your_file.sql
```

## If db not created
```bash
sudo -u postgres psql -d postgres -f /path/to/your_file.sql # 
```
## Verify
```bash
sudo -u postgres psql -d pern_todo -c "\dt" # Verify if table created
```

NOTE: In PostgreSQL, IF NOT EXISTS is supported for objects like tables (CREATE TABLE IF NOT EXISTS ...), schemas, and roles, not for CREATE DATABASE.


```bash
sudo -u postgres psql

\c db_name

SELECT * FROM table_name;

DROP TABLE table_name; # deletes table

```