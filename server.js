const http = require("http");
http.createServer((_, res) => { res.end("preview ok\n"); })
  .listen(process.env.PORT || 3000, "0.0.0.0", () => console.log("up"));
