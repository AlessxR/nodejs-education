const fs = require("fs");

// write file
fs.writeFile("./first.txt", "First file text", (err) => {
    if (err) console.log(err);
    else {
        console.log("File first.txt was written");
        fs.appendFile("./first.txt", "\nOne more line", (err) => {
            if (err) console.log(err);
            else {
                console.log("File first.txt was appended");
                fs.rename("./first.txt", "./renamed-first.txt", (err) => {
                    if (err) console.log(err);
                    else console.log("File was renamed");
                });
            }
        });
    }
});

// append to the file
fs.appendFile("./first.txt", "\nOne more line", (err) => {
    if (err) console.log(err);
    else console.log("File first.txt was appended");
});
