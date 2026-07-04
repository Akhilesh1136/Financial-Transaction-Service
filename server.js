require("dotenv").config();

require("./src/config/db");

const createUserTable = require("./src/models/userModel");
const createTransactionTable = require("./src/models/transactionModel");
const seedUsers = require("./src/utils/seedUsers");

const app = require("./src/app");
const startConsumer = require("./src/kafka/consumer");

const PORT = process.env.PORT || 33400;

app.listen(PORT, async () => {

    console.log(`🚀 Server is running on http://localhost:${PORT}`);

    // 1. Create tables
    await createUserTable();

    await createTransactionTable();

    // 2. Insert initial users
    await seedUsers();

    // 3. Start Kafka
    await startConsumer();

});