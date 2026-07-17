const http = require("http");
const fs = require("fs");
const greet = require("./utils");

const server = http.createServer((req, res) => {

    console.log(req.url);

    if (req.url === "/") {
        res.end("Home Page");
    }
    else if (req.url === "/read") {

        fs.readFile("message.txt", "utf8", (err, data) => {

            if (err) {
                res.statusCode = 500;
                res.end("Error reading file");
                return;
            }
            res.end(data);
        });
    }

    else if (req.url === "/write") {

    fs.writeFile(
        "message.txt",
        "I wrote this for understanding write File concept",
        (err) => {

            if (err) {
                res.statusCode = 500;
                res.end("Error writing file");
                return;
            }
            res.end("File written successfully!");
        });
    }

    else if (req.url === "/greet") {
    res.end(greet("Mrunmayee"));
}


    else {
        res.statusCode = 404;
        res.end("Page Not Found");
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});