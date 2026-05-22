const express = require("express");
require("./db");

const postRoutes = require("./posts");

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.send("API Working ");
});
app.use("/posts", postRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
