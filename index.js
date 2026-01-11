const express = require("express");
const { join } = require("path");
const cors = require("cors");
const http = require("http");
const app = express();

const { Server } = require("socket.io");
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://127.0.0.1:5500",
  },
});
// app.get("/", (req, res) => {
//   res.sendFile(join(__dirname, "index.html"));
// });
app.use(cors());
io.on("connection", (socket) => {
  console.log("a user connected", socket.id);
  socket.on("chat message", (msg) => {
    console.log("message: " + msg);
    io.emit("send_message_to_all_users", msg);
  });
  socket.on("typing", () => {
    socket.broadcast.emit("show_typing_status");
  });
  socket.on("stop_typing", () => {
    socket.broadcast.emit("mute_typing_status");
  });
  socket.on("disconnect", () => {
    console.log("User left the chat", socket.id);
  });
});
server.listen(3000, () => {
  console.log("I'm listening you on port 3000");
});
