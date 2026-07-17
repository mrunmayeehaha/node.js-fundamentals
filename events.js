const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("greet", () => {
    console.log("My EventEmitter is working. Thank god!");
});

emitter.emit("greet");