import ws from "ws";
import { client } from "@repo/db";

const server = new ws.Server({ port: 3001 });

server.on("connection", (socket) => {
  console.log("Client connected");

  const user = client.user.create({
    data: {
      username: "test" + Date.now(),
      password: "test",
    },
  });

  console.log(user);

  socket.on("message", (message) => {
    console.log(message);
  });
});
