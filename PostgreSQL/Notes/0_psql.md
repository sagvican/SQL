# psql

## Execute .sql file
```bash
# Connect to the default 'postgres' database to create your new db
psql -U username -d database_name -f /path/to/your/file.sql # file

# Terminal
psql -U postgres -d postgres -c "CREATE DATABASE my_new_db;" # The -c flag tells psql to run the command and exit immediately, without leaving you stuck inside the shell

# Alternate: createdb automatically connect to default db
createdb -U postgres new_db_name 
```

## For linux or if peer authentication fails
```bash
sudo -u postgres psql -d postgres -f ./1_create-db.sql # running as linux postgres user

# psql -U postgres -d db_name
sudo -u postgres psql -d db_name

SELECT current_database(); # selecting db

SELECT version(); # show version

SELECT current_user; # display current user

\q # to exit or use exit
```
sudo is required for creating db, users, rules etc

- sudo -u &rarr; linux switch user
- -U &rarr; postresql user


## END
