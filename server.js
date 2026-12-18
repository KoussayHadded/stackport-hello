require("http").createServer((req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end("<h1>Hello from Stackport</h1><p>Built by GitHub Actions.</p>");
}).listen(3000);
