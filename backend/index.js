import https from "https";
import { sslOptions } from "./src/config/ssl/sslConfig.js";
import { app } from "./src/server.js";
import { PORT } from "./src/config/config.js";
import express from "express";

https.createServer(sslOptions, app).listen(PORT, () => {
  console.log(`HTTPS server is running on port ${PORT}`);
});

const httpApp = express();
httpApp.all("*", (req, res) => {
  res.redirect(`https://${req.headers.host}${req.url}`);
});

httpApp.listen(80, () => {
  console.log("HTTP to HTTPS redirection is enabled on port 80");
});
