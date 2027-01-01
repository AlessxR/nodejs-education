const getUsersHandler = (req, res) => {
    res.send("Response from the get users handler");
};

const getSingleUserHandler = (req, res) => {
    console.log(req.params); // Log the dynamic parameter to the console
    const userId = req.params.userId;
    res.send(`Response from the user handler for user ID: ${userId}`); // Use the dynamic parameter in the response
};

const postUsersHandler = (req, res) => {
    res.send("Response from the post users handler");
};

module.exports = {
    getUsersHandler,
    getSingleUserHandler,
    postUsersHandler,
};
