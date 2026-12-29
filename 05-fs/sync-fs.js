const fs = require("fs");

fs.writeFileSync("./first.txt", "First file text");
console.log("File firsts.txt was written");
fs.appendFileSync("./first.txt", "\nOne more line");
console.log("File first.txt was appended");
fs.renameSync("./first.txt", "./renamed-first.txt");
console.log("File was renamed");

// fs.writeFile("./first.txt", "First file text")
//     .then(() => console.log("File firsts.txt was written"))
//     .then(() => fs.appendFile("./first.txt", "\nOne more line"))
//     .then(() => console.log("File first.txt was appended"))
//     .then(() => fs.rename("./first.txt", "./renamed-first.txt"))
//     .then(() => console.log("File was renamed"))
//     .catch((err) => console.log(err));
