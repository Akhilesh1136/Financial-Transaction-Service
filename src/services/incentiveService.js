const axios = require("axios");

async function getIncentive(transaction) {
    try {
        const response = await axios.post(
            "http://localhost:8080/incentive",
            transaction,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data;

    } catch (error) {
        console.error("❌ Incentive API Error");

        if (error.response) {
            console.error(error.response.data);
        } else {
            console.error(error.message);
        }

        return { amount: 0 };
    }
}

module.exports = {
    getIncentive
};