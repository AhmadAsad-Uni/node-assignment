const http = require("http");

http.get("http://localhost:3000/api", (res) => {

    let data = "";

    res.on("data", (chunk) => {
        data += chunk;
    });

    res.on("end", () => {
        try {
            const jsonData = JSON.parse(data);
            console.log("Response from server:");
            console.log(jsonData);
        } catch (error) {
            console.error("Error parsing JSON:", error);
        }
    });

}).on("error", (err) => {
    console.error("Request error:", err.message);
});