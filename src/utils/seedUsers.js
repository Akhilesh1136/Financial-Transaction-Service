const pool = require("../config/db");

async function seedUsers() {

    const count = await pool.query(
        "SELECT COUNT(*) FROM users"
    );

    if (Number(count.rows[0].count) > 0) {
        console.log("✅ Users already exist");
        return;
    }

    await pool.query(`
        INSERT INTO users(name, balance)
        VALUES
        ('Alice',1000),
        ('Bob',500),
        ('Charlie',2500),
        ('David',700);
    `);

    console.log("✅ Sample Users Created");

}

module.exports = seedUsers;