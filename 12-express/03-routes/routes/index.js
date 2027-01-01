const express = require("express");
const commentsRouter = require("./routes/comments");
const usersRouter = require("./routes/users");
const { getRootHandler } = require("./controllers/root");

const router = express.Router();

router.get("/", getRootHandler);
router.use("/comments", commentsRouter); // Mount the comments router at the /comments path
router.use("/users", usersRouter); // Mount the users router at the /users path

module.exports = router;
