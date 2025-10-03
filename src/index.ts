import { WebSocketServer, WebSocket } from "ws";
import http from "http";

const server = http.createServer(function (request: any, response: any) {
  console.log(new Date() + " Received request for " + request.url);
  response.end("Hi there");
});

const wss = new WebSocketServer({ server });

wss.on("connection", function connection(socket) {
  socket.on("error", (err) => console.error(err));

  socket.on("message", function message(data, isBinary) {
    console.log(data);
    wss.clients.forEach(function each(client) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data, { binary: isBinary });
      }
    });
  });
  socket.send("Hello, message from the ws server");
});

server.listen(8080, function () {
  console.log(`Server listening on port 8080`);
});
