const express = require("express");

const app = express();

const firstHandler = (req, res, next) => {
    res.send("Response from the first handler");
    next();
};

const secondHandler = (req, res, next) =>
    res.send("Response from the second handler");

app.get("/", firstHandler);
app.get("/second", secondHandler);

app.listen(3000, () => console.log("Server running on port 3000"));
