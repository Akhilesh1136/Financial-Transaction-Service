const pool = require("../config/db");

// Find user by ID (uses transaction client)
async function findUserById(client, id) {

    const result = await client.query(
        `
        SELECT *
        FROM users
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0];

}

// Get user balance
async function getUserBalance(id) {

    const result = await pool.query(
        `
        SELECT balance
        FROM users
        WHERE id = $1
        `,
        [id]
    );

    if (result.rows.length === 0) {
        return 0;
    }

    return Number(result.rows[0].balance);

}

// Update balance (uses transaction client)
async function updateBalance(client, id, balance) {

    await client.query(
        `
        UPDATE users
        SET balance = $1
        WHERE id = $2
        `,
        [balance, id]
    );

}

// Create user (uses pool because it is outside any transaction)
async function createUser(name, balance) {

    await pool.query(
        `
        INSERT INTO users(name, balance)
        VALUES($1, $2)
        `,
        [name, balance]
    );

}
module.exports = {
    findUserById,
    updateBalance,
    createUser,
    getUserBalance
};