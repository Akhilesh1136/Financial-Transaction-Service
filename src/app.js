const express = require("express");
const cors = require("cors");
const balanceRoute = require("./routes/balanceRoute");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(balanceRoute);

// Test Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        service: "Financial Transaction Service",
        version: "1.0.0",
        status: "Running"
    });
});

module.exports = app;