const express = require("express");

const app = express();

const logger = (req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
};

app.use(logger); // Apply the logger middleware to all routes
app.use(express.json()); // Middleware to parse JSON request bodies automatically
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded request bodies automatically
app.use((req, res, next) => {
    console.log(req.body);
    console.log(req.headers["content-type"]);
    next();
});

app.use((req, res, next) => {
    console.log(req.body);
    return res.send(
        "This is the response from the middleware that logs the request body.",
    );
});

app.use((req, res) => res.send("Response from the express server!"));

app.listen(5000, () => console.log("Server running on port 5000"));
