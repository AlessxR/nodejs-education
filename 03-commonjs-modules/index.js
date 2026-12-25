// console.log(arguments.callee.toString()); // type of function

// console.log(__filename); // current absolute path file name

const exportedObject = require("./multiply-exports.js");
const greeting = require("./single-export.js"); // return func

const { myName, myHobbies, myFavoriteNumber } = exportedObject; // destr
console.log(exportedObject); // object
greeting("Alex");
