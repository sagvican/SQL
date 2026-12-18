import express from "express";
import { query } from "./db.js";

const app = express();
app.use(express.json());

// 1. CREATE a new todo
app.post("/todos", async (req, res) => {
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }

    try {
        const { rows } = await query(
            "INSERT INTO todos (title) VALUES ($1) RETURNING *",
            [title],
        );
        res.status(201).json(rows[0]); // If you try only rows, you will see other unwanted data. same in above returning case or just try without returning *
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Failed to create todo" });
    }
});

// 2. READ all todos
app.get("/todos", async (req, res) => {
    try {
        const { rows } = await query("SELECT * FROM todos ORDER BY id ASC");

        if (!rows || rows.length < 1) {
            return res
                .status(200)
                .json({ message: "No todos found", todos: [] });
        }

        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Failed to fetch todos" });
    }
});

// 3. READ a single todo by ID
app.get("/todos/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const { rows } = await query("SELECT * FROM todos WHERE id = $1", [id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: "Todo not found" });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Failed to fetch todo" });
    }
});

// 4. UPDATE a todo (title and/or completed status)
app.put("/todos/:id", async (req, res) => {
    const { id } = req.params;
    const { title, completed } = req.body;

    try {
        const { rows } = await query(
            `UPDATE todos 
       SET title = COALESCE($1, title), 
           completed = COALESCE($2, completed) 
       WHERE id = $3 
       RETURNING *`,
            [title, completed, id],
        );
        /* title=$1, completed=$2 & id=$3 */

        if (rows.length === 0) {
            return res.status(404).json({ error: "Todo not found" });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Failed to update todo" });
    }
});

// 5. DELETE a todo
app.delete("/todos/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const { rows } = await query(
            "DELETE FROM todos WHERE id = $1 RETURNING *",
            [id],
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: "Todo not found" });
        }
        res.json({ message: "Todo deleted", todo: rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Failed to delete todo" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

/* INSERT
INSERT statement that adds a new row to your database and immediately returns the newly created record back to your Node.js app.

1. syntax(we exported) : query(sqlString, valuesArray);
    - First argument (sqlString): The SQL command containing numbered placeholders ($1, $2, $3, etc.).
    
    - Second argument (valuesArray): A JavaScript array of values that map in order to those placeholders (index 0 goes to $1, index 1 goes to $2, and so on).


2. SQL Keyword Breakdown
    - INSERT INTO todos (title): Tells PostgreSQL to add a new row into the todos table and populate only the title column (other columns like id, completed, and created_at fill automatically via their table defaults).

    - VALUES ($1): Specifies the data to insert, using $1 as a placeholder instead of hardcoding user input directly into the string.

    - RETURNING *: A PostgreSQL-specific clause that tells the database to send back all columns (*) of the newly inserted row in result.rows[0].


3. Why Use $1? (Parameterized Queries)

Never concatenate user input directly into SQL strings like `VALUES ('${title}')`. Using $1 with [title] solves two major problems:
    1. Prevents SQL Injection: PostgreSQL sends the SQL command and the [title] data separately. Even if a user types malicious SQL like '); DROP TABLE todos;--, Postgres treats it strictly as plain text, not executable code.

    2. Handles Quotes & Special Characters Automatically: If a user enters "Buy mom's groceries", the apostrophe won't break your SQL syntax—pg escapes it safely for you.

Note: Numbering always starts at $1 (not $0), and if you don't wrap the value in an array ([title]), pg will throw an error.


4. Why Use RETURNING *?
By default, a standard SQL INSERT, UPDATE, or DELETE only returns a command status (like INSERT 0 1), not the actual data.
    - Without RETURNING *: You would have to run a second SELECT query just to find out what auto-generated id or created_at timestamp Postgres assigned to the new todo.

    - With RETURNING *: Postgres returns the complete row immediately so your Express API can send it straight to the frontend via res.status(201).json(rows[0]).

    - Returning specific columns: If you don't need every column back (for example, hiding a password hash), list only what you want: RETURNING id, title, completed.

5. Common Variations You'll Use
    - Multiple parameters: query('INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING id, name', ['Alex', 'alex@example.com', 28]);

    - Reusing the same placeholder twice: await query('SELECT * FROM todos WHERE title ILIKE $1 OR description ILIKE $1', [`%${searchTerm}%`]);
*/

/* why almost always rows[0]?
Because pg always returns rows as an array—even when your SQL query only affects or fetches a single record—and REST APIs expect a single JSON object ({ ... }) rather than a one-item array ([{ ... }]) for single-item endpoints.
*/

/* UPDATE
The PUT /todos/:id route updates an existing row in PostgreSQL using COALESCE() so you can update either title, completed, or both in a single query without accidentally wiping out fields you didn't send.


1. Gathering Inputs (req.params & req.body)
    - const { id } = req.params;: Grabs the todo's ID from the URL (e.g., /todos/5 gives id = "5").

    - const { title, completed } = req.body;: Grabs the new values sent in the JSON request body. If the client only sends { "completed": true }, title is undefined (which pg automatically converts to SQL NULL).


2. How COALESCE($1, title) Works
In SQL, COALESCE(a, b) returns the first non-null value it finds.

    - Scenario A (Partial update): You send { "completed": true } and omit title.
	    - $1 is NULL, so COALESCE(NULL, title) falls back to the existing title column value.

	    - $2 is true, so COALESCE(true, completed) updates completed to true.

    - Scenario B (Full update): You send { "title": "New name", "completed": false }.
	    - Both $1 and $2 are non-null, so both columns update to the new values.

(Without COALESCE, sending { "completed": true } would overwrite title with NULL and crash because title is NOT NULL.)


3. Why WHERE id = $3 Is Critical
    - WHERE id = $3 ensures PostgreSQL only updates the specific row matching the URL parameter.

    - Warning: If you ever forget the WHERE clause in an UPDATE query, PostgreSQL will overwrite every single row in your todos table.


4. Handling the Result (RETURNING * & 404)
    - RETURNING *: Sends back the updated row so you don't need a second SELECT query.

    - if (rows.length === 0): If someone calls PUT /todos/999 for an ID that doesn't exist, Postgres updates 0 rows and returns []. This check catches that and sends a 404 Not Found status.

    - res.json(rows[0]): Returns the single updated todo object to the client.
*/
