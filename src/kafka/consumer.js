const { processTransaction } = require("../services/transactionService");

const { Kafka } = require("kafkajs");

const kafka = new Kafka({
    clientId: "financial-transaction-service",
    brokers: [process.env.KAFKA_BROKER],
});

const consumer = kafka.consumer({
    groupId: "transaction-group",
});

async function startConsumer() {
    try {

        await consumer.connect();

        console.log("✅ Kafka Consumer Connected");

        await consumer.subscribe({
            topic: process.env.KAFKA_TOPIC,
            fromBeginning: true,
        });

        console.log(`📩 Listening on topic: ${process.env.KAFKA_TOPIC}`);

        await consumer.run({
            eachMessage: async ({ topic, partition, message }) => {

                const transaction = JSON.parse(
                    message.value.toString()
                );

                console.log("📩 Transaction Received:");

                console.log(transaction);

                await processTransaction(transaction);

            },
        });

    } catch (error) {

        console.error("Kafka Error:", error);

    }
}

module.exports = startConsumer;