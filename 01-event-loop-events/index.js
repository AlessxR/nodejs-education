const fs = require("fs");
const dns = require("dns");

function timestamp() {
    return performance.now().toFixed(2);
}

console.log("Program start!");

setTimeout(() => {
    console.log("Timeout 1");
    performance.now();
}, 100);

setTimeout(() => {
    process.nextTick(() => console.log("Next Tick2", timestamp()));
    console.log("Timeout 2", timestamp());
}, 100);

fs.writeFile("./test.txt", "Hello Node.js", () => console.log("File written")); // async write

Promise.resolve().then(() => console.log("Promise 1")); // promise first

process.nextTick(() => console.log("Text tick 1")); // first callback function

dns.lookup("google.com", (err, address, family) =>
    console.log("Google com DNS", address, family, timestamp()),
);

console.log("Program end!");
