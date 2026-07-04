const pool = require("../config/db");

async function createUserTable() {
    const query = `
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            balance DECIMAL(15,2) DEFAULT 0
        );
    `;

    await pool.query(query);

    console.log("✅ Users table ready");
}

module.exports = createUserTable;