import { Server } from "socket.io";

const rooms = {};

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(board) {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function getWinningLine(board, winner) {
  if (!winner) return null;
  for (const [a, b, c] of winningLines) {
    if (board[a] === winner && board[b] === winner && board[c] === winner) {
      return [a, b, c];
    }
  }
  return null;
}

function emitGameState(io, roomId) {
  const room = rooms[roomId];
  if (!room) return;

  room.players.forEach((player) => {
    const playerSocket = io.sockets.sockets.get(player.id);
    if (!playerSocket) return;

    playerSocket.emit("game_state", {
      roomId,
      board: room.board,
      turn: room.turn,
      symbol: player.symbol,
      winner: room.winner,
      isDraw: false,
      winningLine: getWinningLine(room.board, room.winner),
    });
  });
}

export function createSocketServer(server) {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    socket.on("create_room", () => {
      const roomId = Math.random().toString(36).substring(2, 8).toUpperCase();

      rooms[roomId] = {
        players: [{ id: socket.id, symbol: "X" }],
        board: Array(9).fill(null),
        turn: "X",
        winner: null,
      };

      socket.join(roomId);
      socket.emit("room_created", roomId);
    });

    socket.on("join_room", (roomId) => {
      const room = rooms[roomId];

      if (!room) {
        socket.emit("join_error", "Room does not exist");
        return;
      }

      if (room.players.length >= 2) {
        socket.emit("join_error", "Room full");
        return;
      }

      room.players.push({ id: socket.id, symbol: "O" });
      socket.join(roomId);

      socket.emit("join_success");
      io.to(roomId).emit("start_game");
      emitGameState(io, roomId);
    });

    socket.on("request_state", ({ roomId }) => {
      const room = rooms[roomId];
      if (!room) return;

      const player = room.players.find((p) => p.id === socket.id);
      if (!player) return;

      const playerSocket = io.sockets.sockets.get(player.id);
      if (!playerSocket) return;

      const isDraw =
        !room.board.includes(null) && !room.winner && !calculateWinner(room.board);

      playerSocket.emit("game_state", {
        roomId,
        board: room.board,
        turn: room.turn,
        symbol: player.symbol,
        winner: room.winner,
        isDraw,
        winningLine: getWinningLine(room.board, room.winner),
      });
    });

    socket.on("make_move", ({ roomId, index }) => {
      const room = rooms[roomId];
      if (!room) return;

      const player = room.players.find((p) => p.id === socket.id);
      if (!player) return;

      if (room.winner) return;

      if (index < 0 || index > 8) return;
      if (room.board[index] !== null) return;

      if (room.turn !== player.symbol) return;

      room.board[index] = player.symbol;

      const winner = calculateWinner(room.board);
      if (winner) {
        room.winner = winner;
        io.to(roomId).emit("game_over", {
          board: room.board,
          winner,
          isDraw: false,
          winningLine: getWinningLine(room.board, winner),
        });
        return;
      }

      if (!room.board.includes(null)) {
        room.winner = null;
        io.to(roomId).emit("game_over", {
          board: room.board,
          winner: null,
          isDraw: true,
          winningLine: null,
        });
        return;
      }

      room.turn = room.turn === "X" ? "O" : "X";

      io.to(roomId).emit("move_made", {
        board: room.board,
        turn: room.turn,
      });
    });

    socket.on("reset_game", ({ roomId }) => {
      const room = rooms[roomId];
      if (!room) return;

      room.board = Array(9).fill(null);
      room.turn = "X";
      room.winner = null;

      io.to(roomId).emit("game_reset", {
        board: room.board,
        turn: room.turn,
      });
    });
  });

  return io;
}
