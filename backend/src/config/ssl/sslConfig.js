import fs from "fs";

export const sslOptions = {
  key: fs.readFileSync("./src/config/ssl/private-key.pem"),
  cert: fs.readFileSync("./src/config/ssl/certificate.pem"),
};
