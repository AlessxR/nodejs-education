const express = require("express");

const app = express();

const getRootHandler = (req, res) => {
    res.send("Response from the first handler");
};

const getCommentsHandler = (req, res) => {
    res.send("Response from the comments handler");
};

const postCommentsHandler = (req, res) => {
    res.send("Response from the post comments handler");
};

app.get("/", getRootHandler);
app.get("/comments", getCommentsHandler); // This route will only respond to GET requests
app.post("/comments", postCommentsHandler); // This route will only respond to POST requests

app.listen(3000, () => console.log("Server running on port 3000"));
