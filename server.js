const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/api", require("./routes/authRoutes"));

app.listen(process.env.PORT, () =>
    console.log(`Server running on ${process.env.PORT}`)
);