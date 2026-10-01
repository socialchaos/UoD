const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 3000;

http.createServer((req, res) => {
  let requestedPath = req.url === "/" ? "index.html" : req.url.replace(/^\/+/, "");

  const filePath = path.join(__dirname, requestedPath);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("File not found");
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType =
      extension === ".html" ? "text/html" :
      extension === ".css" ? "text/css" :
      extension === ".js" ? "application/javascript" :
      "text/plain";

    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
}).listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
