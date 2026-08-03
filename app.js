const http = require("http");
const helper = require("./routes/router");

const PORT = 3001;

const server = http.createServer((req, res) => {
    helper.onRequests(req, res);
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
