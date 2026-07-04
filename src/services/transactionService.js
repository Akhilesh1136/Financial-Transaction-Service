const pool = require("../config/db");

const userRepository = require("../repositories/userRepository");
const transactionRepository = require("../repositories/transactionRepository");
const { getIncentive } = require("./incentiveService");

async function processTransaction(transaction) {

    const { senderId, recipientId, amount } = transaction;

    // ==========================
    // Get DB Connection
    // ==========================

    const client = await pool.connect();

    try {

        // ==========================
        // Find Sender & Recipient
        // ==========================

        const sender = await userRepository.findUserById(
            client,
            senderId
        );

        const recipient = await userRepository.findUserById(
            client,
            recipientId
        );

        // ==========================
        // Validation
        // ==========================

        if (!sender) {
            console.log("❌ Invalid Sender");
            return;
        }

        if (!recipient) {
            console.log("❌ Invalid Recipient");
            return;
        }

        if (Number(sender.balance) < Number(amount)) {
            console.log("❌ Insufficient Balance");
            return;
        }

        // ==========================
        // Get Incentive
        // ==========================

        const incentive = await getIncentive(transaction);

        console.log("💰 Incentive:", incentive);

        const incentiveAmount =
            Number(incentive.amount);

        // ==========================
        // Calculate New Balances
        // ==========================

        const senderBalance =
            Number(sender.balance) - Number(amount);

        const recipientBalance =
            Number(recipient.balance)
            + Number(amount)
            + incentiveAmount;

        // ==========================
        // Begin Transaction
        // ==========================

        await client.query("BEGIN");

        // ==========================
        // Update Sender
        // ==========================

        await userRepository.updateBalance(
            client,
            senderId,
            senderBalance
        );

        // ==========================
        // Update Recipient
        // ==========================

        await userRepository.updateBalance(
            client,
            recipientId,
            recipientBalance
        );

        // ==========================
        // Save Transaction
        // ==========================

        await transactionRepository.saveTransaction(
            client,
            senderId,
            recipientId,
            amount
        );

        // ==========================
        // Commit
        // ==========================

        await client.query("COMMIT");

        console.log("✅ Transaction Processed Successfully");

    } catch (error) {

        await client.query("ROLLBACK");

        console.error("❌ Transaction Rolled Back");

        console.error(error);

    } finally {

        client.release();

    }

}

module.exports = {
    processTransaction
};