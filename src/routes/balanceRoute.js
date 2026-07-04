const express = require("express");
const router = express.Router();

const { getUserBalance } = require("../repositories/userRepository");

router.get("/balance", async (req, res) => {

    try {

        const userId = Number(req.query.userId);

        const balance = await getUserBalance(userId);

        res.json({
            balance
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            balance: 0
        });

    }

});

module.exports = router;