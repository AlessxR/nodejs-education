const getRootHandler = (req, res) => {
    res.send("Response from the first handler");
};

module.exports = {
    getRootHandler,
};
