const express = require("express");
const app = express();
const db = require("./db"); // Import the database connection

const Person = require("./models/person"); // Import the Person model

const bodyParser = require("body-parser");
app.use(bodyParser.json()); // Middleware to parse JSON request bodies

const personRoutes = require("./routes/personRoutes"); // Import the person routes
app.use("/persons", personRoutes); // Use the person routes for all requests starting with "/"

console.log("This is a server.js file.");

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});