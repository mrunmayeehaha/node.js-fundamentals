const fs = require("fs");
const readstream = fs.createReadStream("message.txt", "utf8");

readstream.on("data", (chunk) => {
    console.log(chunk);
});

readstream.on("end", () => {
    console.log("Reading finished! lessgooo");
});

