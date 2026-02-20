import express from "express";
import http from "http";
import cors from "cors";
import { createSocketServer } from "./socket.js";

const app = express();
app.use(cors());

const server = http.createServer(app);

createSocketServer(server);

server.listen(3000, () => console.log("Server running on 3000"));
