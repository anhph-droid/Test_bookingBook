const sql = require("mssql");

const config = {
    user: "sa",
    password: "1234",
    server: "localhost",
    database: "Booking_book2",
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

async function connect() {
    try {
        const pool = await sql.connect(config);
        console.log("✅ Database connected");
        return pool;
    } catch (err) {
        console.error("❌ Database connection failed:", err.message);
        throw err;
    }
}

module.exports = { connect };   