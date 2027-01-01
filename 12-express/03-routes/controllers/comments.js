const getCommentsHandler = (req, res) => {
    res.send("Response from the comments handler");
};

const getSingleCommentHandler = (req, res) => {
    console.log(req.params); // Log the dynamic parameter to the console
    const commentId = req.params.commentId;
    res.send(`Response from the comment handler for comment ID: ${commentId}`); // Use the dynamic parameter in the response
};

const postCommentsHandler = (req, res) => {
    res.send("Response from the post comments handler");
};

const deleteCommentHandler = (req, res) => {
    const commentId = req.params.commentId;
    res.send(
        `Response from the delete comment handler for comment ID: ${commentId}`,
    );
};

module.exports = {
    getCommentsHandler,
    getSingleCommentHandler,
    postCommentsHandler,
    deleteCommentHandler,
};
