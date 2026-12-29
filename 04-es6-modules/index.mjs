// console.log(module); // undefined

import { season, temperature } from "./named-export.mjs";
import DEFAULT_SERVER, {
    USERNAME as MY_USERNAME,
    password as MY_PASSWORD,
} from "./mixed-exports.mjs";

import getDataFromServer from "./default-exports.mjs"; // another name of function

console.log(season);
console.log(temperature);
getDataFromServer("url");
console.log(MY_PASSWORD);
console.log(MY_USERNAME);
