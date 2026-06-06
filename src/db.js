import postgres from 'postgres';

const sql = postgres({
        host: 'localhost',
        port: 5432,
        database: 'my_db',
        username: 'postgres',
        password: 'postgres',
});

// await sql`DROP TABLE IF EXISTS todos`;
// await sql`DROP TABLE IF EXISTS users`;

async function createUsersTable() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `;
    console.log("OK");
  } catch (err) {
    console.error("Error creating table:", err);
  }
}

async function createTodosTable() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS todos (
        id SERIAL PRIMARY KEY,
        user_id INT,
        task TEXT,
        completed BOOLEAN DEFAULT FALSE,
        FOREIGN KEY(user_id) REFERENCES users(id)
      )
    `;
    console.log("OK");
  } catch (err) {
    console.error("Error creating table:", err);
  }
}

createUsersTable();
createTodosTable();

/*async function getUsers() {
  
  const users = await sql`
    SELECT *
    FROM users 
  `
  return users;
};*/


export default sql