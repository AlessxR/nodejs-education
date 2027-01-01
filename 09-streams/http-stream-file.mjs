import http from "http";
import fs from "fs";

const server = http.createServer((req, res) => {
    console.log(req);
    if (req.url === "/" && req.method === "GET") {
        const filePath = "./files/index.html";
        const readStream = fs.createReadStream(filePath); // create a readable stream from the file
        res.statusCode = 200; // set status code to 200 (OK)
        res.setHeader("Content-Type", "text/html"); // set response header to indicate HTML content
        readStream.pipe(res); // pipe the readable stream to the response object
    }

    if (req.url === "/no-stream" && req.method === "GET") {
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.setHeader("Content-Type", "text/plain");
                res.end("Internal Server Error");
            }
            res.statusCode = 200;
            res.setHeader("Content-Type", "text/html");
            res.end(data);
        });
    }
});

server.listen(5000, () => {
    console.log("Server was launched");
}); // event loop is running and waiting for requests
