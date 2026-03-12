const http = require("http");
const fs = require("fs");

const name = "Ahmad Asad";
const studentID = "12429257";

const server = http.createServer((req, res) => {

    if (req.url === "/") {

        fs.readFile("index.html", (err, data) => {

            if (err) {
                res.writeHead(500, {"Content-Type": "text/plain"});
                res.end("Error loading HTML file");
                return;
            }

            res.writeHead(200, {"Content-Type": "text/html"});
            res.end(data);
        });
    }

    else if (req.url === "/api") {

        const responseData = {
            name: name,
            studentID: studentID
        };

        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify(responseData));
    }

    else {
        res.writeHead(404, {"Content-Type": "text/plain"});
        res.end("Page not found");
    }

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});