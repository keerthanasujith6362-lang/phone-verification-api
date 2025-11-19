require("dotenv").config();
const express = require("express");
const connectDB = require("./db");

const app = express();
app.use(express.json());
app.use(express.static("public"));

connectDB();

app.use("/api/auth", require("./routes/auth"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/../public/index.html");
});

module.exports = app;

if (!process.env.LAMBDA_TASK_ROOT) {
    app.listen(process.env.PORT || 3000, () =>
        console.log("Server running")
    );
}
