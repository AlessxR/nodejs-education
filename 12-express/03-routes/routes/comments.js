// only routes related to comments will be defined here

const express = require("express");
const {
    getCommentsHandler,
    getSingleCommentHandler,
    postCommentsHandler,
    deleteCommentHandler,
} = require("../controllers/comments");

const router = express.Router();

router.get("/", getCommentsHandler);
router.post("/", postCommentsHandler);
router.get("/:commentId", getSingleCommentHandler);
router.delete("/:commentId", deleteCommentHandler);

module.exports = router; // object with routes that can be used in other files
