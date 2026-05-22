const express = require("express");
require("./db");
const postRoutes = require("./posts");

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.send("API Working");
});
app.use("/posts", postRoutes);

app.listen(3000, () => {
    console.log("Server running");
});