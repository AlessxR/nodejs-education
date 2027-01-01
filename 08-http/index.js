const http = require("http");

const server = http.createServer((req, res) => {
    console.log(req);
    if (req.url === "/") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end("<h1>Hello World</h1>");
    }

    if (req.url === "/text") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain");
        res.end("This is a simple text response.");
    }

    res.status = 404; // set the status code to 404 for any other request
    res.setHeader("Content-Type", "text/html"); // set the content type to HTML for the 404 response
    res.end("<h1>Page not found</h1>");
});

server.listen(5000, () => {
    console.log("Server was launched");
}); // event loop is running and waiting for requests
