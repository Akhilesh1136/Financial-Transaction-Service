const pool = require("../config/db");

async function createTransactionTable() {

    const query = `
        CREATE TABLE IF NOT EXISTS transactions (

            id SERIAL PRIMARY KEY,

            sender_id INT REFERENCES users(id),

            recipient_id INT REFERENCES users(id),

            amount DECIMAL(15,2) NOT NULL,

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

        );
    `;

    await pool.query(query);

    console.log("✅ Transactions table ready");

}

module.exports = createTransactionTable;