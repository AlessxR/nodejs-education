// create http module
// const http = require("http");

// const server = http.createServer((req, res) => {
//     res.end("Response frm the HTTP server");
// });

// server.listen(5000, () => {
//     console.log("Server was launched");
// });

// create express method
const express = require("express");
const app = express(); // create an instance of the express application

// get request to the root route
app.get("/", (req, res) => {
    res.send("<h1>Hello World</h1>");
});

app.listen(5000, () => {
    console.log("Express server was launched");
}); // event loop is running and waiting for requests
