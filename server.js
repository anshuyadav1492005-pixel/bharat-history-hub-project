const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Public folder ko website ke liye use karna
app.use(express.static(path.join(__dirname, "public")));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
    console.log(`Bharat History Hub running at http://localhost:${PORT}`);
});