// // app.js (top of file)
// const path = require("path");
// process.env.NODE_ENV = process.env.NODE_ENV || "development";

// // Load base .env, then overlay environment-specific file if present

// // If you keep only environment-specific files, load just one:
// require('dotenv').config({
//   path: path.join(__dirname, process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development')
// });

// // Now the rest of your app.js continues unchanged…

// const express = require("express");
// const app = express();
// const sanitizeHTML = require("sanitize-html");
// const jwt = require("jsonwebtoken");

// app.use(express.urlencoded({ extended: false }));
// app.use(express.json());

// app.use("/", require("./router"));

// const server = require("http").createServer(app);

// const io = require("socket.io")(server, {
//   pingTimeout: 30000,
//   cors: true,
// });

// io.on("connection", function (socket) {
//   socket.on("chatFromBrowser", function (data) {
//     try {
//       let user = jwt.verify(data.token, process.env.JWTSECRET);
//       socket.broadcast.emit("chatFromServer", { message: sanitizeHTML(data.message, { allowedTags: [], allowedAttributes: {} }), username: user.username, avatar: user.avatar });
//     } catch (e) {
//       console.log("Not a valid token for chat.");
//     }
//   });
// });

// module.exports = server;

// app.js (backend entry)

// 1) ENV LOADING — you said you already added lines 1–11.
// Make sure this block is literally at the very top of the file.
const path = require("path");
process.env.NODE_ENV = process.env.NODE_ENV || "development";
require("dotenv").config({
  path: path.join(__dirname, process.env.NODE_ENV === "production" ? ".env.production" : ".env.development"),
});

// 2) Imports — unchanged plus the db connect helper
const express = require("express");
const sanitizeHTML = require("sanitize-html");
const jwt = require("jsonwebtoken");
const { connect } = require("./db"); // <-- NEW: import connect

// 3) App setup — unchanged
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// 4) Routes — unchanged
app.use("/", require("./router"));

// 5) HTTP server & Socket.io — unchanged
const server = require("http").createServer(app);
const io = require("socket.io")(server, {
  pingTimeout: 30000,
  cors: true,
});

io.on("connection", function (socket) {
  socket.on("chatFromBrowser", function (data) {
    try {
      let user = jwt.verify(data.token, process.env.JWTSECRET);
      socket.broadcast.emit("chatFromServer", {
        message: sanitizeHTML(data.message, { allowedTags: [], allowedAttributes: {} }),
        username: user.username,
        avatar: user.avatar,
      });
    } catch (e) {
      console.log("Not a valid token for chat.");
    }
  });
});

// 6) Start order — ONLY change: connect before listen
const PORT = Number(process.env.PORT) || 8080;

async function start() {
  // Ensure Mongo is connected before accepting requests
  await connect();

  server.listen(PORT, () => {
    console.log(`✅ API listening on port ${PORT} (pid ${process.pid}) env=${process.env.NODE_ENV}`);
  });
}

start();

// 7) Export server — unchanged
module.exports = server;
