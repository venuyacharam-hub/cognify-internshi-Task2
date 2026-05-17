const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static("public"));

let storedData = [];

app.post("/submit", (req, res) => {

    const { name, email, age } = req.body;

    // Server-side validation
    if (!name || !email || !age) {
        return res.send("All fields are required");
    }

    if (age < 18) {
        return res.send("Age must be 18 or above");
    }

    // Store data temporarily
    storedData.push({
        name,
        email,
        age
    });

    console.log(storedData);

    res.send("Form submitted successfully!");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});