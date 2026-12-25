const myName = "Alexandr";

const myHobbies = ["swimming", "boxing", "cycling"];

const myFavoriteNumber = 77;

console.log("Text from multiply exports CommonJS exports");

exports.myName = myName;
module.exports.myHobbies = myHobbies;
module.exports.myFavoriteNumber = myFavoriteNumber;
