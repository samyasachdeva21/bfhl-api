const express = require("express");
const app = express();

app.use(express.json());

const bfhlRoutes = require("./routes/bfhl.routes");
const healthRoutes = require("./routes/health.routes");

app.use("/bfhl", bfhlRoutes);
app.use("/health", healthRoutes);

module.exports = app;
