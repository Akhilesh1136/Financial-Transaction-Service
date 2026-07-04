const pool = require("../config/db");

// Save transaction (uses transaction client)
async function saveTransaction(client, senderId, recipientId, amount) {

    await client.query(
        `
        INSERT INTO transactions
        (sender_id, recipient_id, amount)
        VALUES ($1, $2, $3)
        `,
        [senderId, recipientId, amount]
    );

}
module.exports = {
    saveTransaction
};