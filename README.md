## Live Tic-Tac-Toe (React + Node + Socket.IO)

Real-time multiplayer Tic-Tac-Toe built with a React + Vite frontend and a Node.js backend using Express and Socket.IO. Host a room, share the code with a friend, and play in real time with synchronized boards.

### Tech stack

- Frontend: React 18, Vite, Tailwind CSS, React Router, lucide-react
- Backend: Node.js, Express, Socket.IO, CORS

### Project structure

- backend/ – Express + Socket.IO server (default port 3000)
- frontend/ – React + Vite app (default port 5173)

### Getting started

1. Install Node.js (version 18 or higher is recommended).
2. Install dependencies for both backend and frontend:
   - From the project root:
     - cd backend
     - npm install
     - cd ../frontend
     - npm install

### Running the app in development

Use two terminals, one for the backend and one for the frontend.

- Backend:
  - cd backend
  - node app.js
  - The server runs on http://localhost:3000

- Frontend:
  - cd frontend
  - npm run dev
  - Open the URL printed by Vite (usually http://localhost:5173)

### Core features

- Create a game room and share the generated code with a friend.
- Join an existing room using the room code from the Lobby screen.
- Real-time move synchronization between both players via Socket.IO.
- Simple, responsive UI built with Tailwind CSS.

### Build and production

- Frontend:
  - cd frontend
  - npm run build
  - The built files will be available in frontend/dist.

You can serve the built frontend using any static file server and point it to the backend running on port 3000.
