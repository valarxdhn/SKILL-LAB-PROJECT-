const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

// The hosted data connection has been intentionally removed.
app.get("/", (_req, res) => {
    res.json({ status: "success", message: "VoltCharge is running in disconnected mode", dataConnected: false });
});

function disconnected(_req, res) {
    res.status(503).json({
        success: false,
        code: "DATA_SOURCE_DISCONNECTED",
        message: "Charging station and booking services are disabled."
    });
}

app.use("/api/stations", disconnected);
app.use("/api/bookings", disconnected);
app.use((_req, res) => res.status(404).json({ success: false, message: "Not found" }));

if (require.main === module) {
    app.listen(PORT, () => console.log(`VoltCharge disconnected mode on port ${PORT}`));
}
module.exports = app;
