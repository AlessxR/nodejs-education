const express = require("express");
const router = require("./routes/index");

const app = express();
app.use(router); // Mount the router at the root path

app.listen(3000, () => console.log("Server running on port 3000"));
