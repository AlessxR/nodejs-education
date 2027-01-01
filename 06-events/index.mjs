import { EventEmitter } from "events";

const myEmitter = new EventEmitter();

myEmitter.on("timeout", () => {
    console.log("Timeout event!");
});

myEmitter.emit("timeout"); // create event
myEmitter.once("singleEvent", () => {
    console.log("Single event occurred");
}); // listener function will be called only one

myEmitter.off("timeout"); // off the event
