const path = require("path");

const filePath = "/Users/Alex/Desktop/node/index.js";
const fileFilePath = "/Users/Alex/Desktop/file.txt";
const relativePath = "./node/movie.mov";

console.log(path.isAbsolute(filePath)); // absolute or not
console.log(path.isAbsolute(relativePath));
console.log(path.basename(filePath)); // last
console.log(path.dirname(filePath));
console.log(path.resolve(relativePath)); // absolute way
console.log(path.extname(relativePath)); // .mov
console.log(path.parse(filePath)); // parse way, object
