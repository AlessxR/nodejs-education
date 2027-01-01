const express = require("express");
const commentsRouter = require("./routes/comments");
const usersRouter = require("./routes/users");

const app = express();

const getRootHandler = (req, res) => {
    res.send("Response from the first handler");
};

app.get("/", getRootHandler);
app.use("/comments", commentsRouter); // Mount the comments router at the /comments path
app.use("/users", usersRouter); // Mount the users router at the /users path

app.listen(3000, () => console.log("Server running on port 3000"));
