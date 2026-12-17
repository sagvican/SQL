import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

export const query = (text, params) => pool.query(text, params); /* This line creates and exports a helper wrapper function around PostgreSQL's connection pool so you can run SQL queries cleanly from any file without manually managing connections. */

export default pool;

/* pg (node-postgres) library
To connect PostgreSQL to an Express backend, use the pg (node-postgres) library with a connection Pool. A pool manages multiple reusable database connections automatically, which prevents your API from crashing under traffic.

Installation: npm i pg

const query = (text, params) => pool.query(text, params);'
    - (text, params): The two arguments the function accepts:
        - text: A string containing your raw SQL command (e.g., 'SELECT * FROM todos WHERE id = $1').

        - params: An optional array of values that safely replace the $1, $2 placeholders in your SQL string (e.g., [5]).

    - => pool.query(text, params): An implicit-return arrow function that forwards both arguments directly to pg's pool.query() method and returns a Promise (which resolves to the query result object containing rows, rowCount, etc.).

*/

/*
const pool = new Pool({
    user: postgres,
    host: localhost,
    database: db_name,
    password: db_passwd,
    port: 5432,
});

password = password assigned to your PostgreSQL database user (DB_USER, usually postgres)

Ubuntu / Linux: By default, the postgres user uses peer authentication and has no password set until you create one. You can set or reset it in your terminal: sudo -u postgres psql -c "ALTER USER postgres WITH PASSWORD 'your_new_password';"

or use AI.
*/