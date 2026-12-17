-- CREATE DATABASE pern_todo;

-- \c pern_todo -- Selects pern_todo database

CREATE TABLE IF NOT EXISTS todo (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


/* USE CLI for database creation
sudo -u postgres createdb pern_todo
*/

/*
For above situation, default db(postgres) requires

sudo -u postgres psql -d postgres -f database.sql = postgres default database, above pern_todo db is created
*/

/* Alternative
Create db from cli
sudo -u postgres createdb pern_todo

OR(If you prefer passing the SQL statement directly without a file or interactive prompt:)
sudo -u postgres psql -d postgres -c "CREATE DATABASE pern_todo;"
*/
