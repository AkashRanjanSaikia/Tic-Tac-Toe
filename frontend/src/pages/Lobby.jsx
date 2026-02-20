import { useEffect, useState } from "react";
import { socket } from "../socket";
import { useNavigate } from "react-router-dom";

const Lobby = () => {
  const [code, setCode] = useState("");
  const [isWaiting, setIsWaiting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleStartGame = () => {
      if (code) {
        setIsWaiting(false);
        navigate(`/game/${code}`);
      }
    };

    socket.on("start_game", handleStartGame);

    return () => {
      socket.off("start_game", handleStartGame);
    };
  }, [code, navigate]);

  const handleCreateGame = () => {
    socket.connect();
    setIsWaiting(true);

    socket.emit("create_room");

    socket.off("room_created");
    socket.on("room_created", (roomId) => {
      setCode(roomId);
    });
  };

  const handleJoinGame = () => {
    if (!code) return;

    socket.connect();
    setIsWaiting(true);

    socket.emit("join_room", code);

    socket.off("join_error");
    socket.on("join_error", (msg) => {
      alert(msg);
      setIsWaiting(false);
    });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-50">
      <section className="w-full max-w-md">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl backdrop-blur">
          <header className="mb-6 text-center">
            <h1 className="text-3xl font-bold tracking-tight">Lobby</h1>
            <p className="mt-2 text-sm text-slate-400">
              Create a room or join with a code to start playing with a friend.
            </p>
          </header>

          <div className="space-y-5">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-200">
                Room code
              </label>
              <input
                type="text"
                placeholder="ABC123"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="block w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm font-mono tracking-[0.25em] text-slate-50 placeholder:text-slate-500 outline-none transition focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
              <p className="text-xs text-slate-400">
                Share this code with your opponent so they can join your room.
              </p>
              {isWaiting && (
                <div className="mt-3 flex items-center gap-2 text-xs text-sky-400">
                  <span className="h-2 w-2 animate-ping rounded-full bg-sky-400" />
                  <span>Waiting for opponent to join the room...</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleCreateGame}
                disabled={isWaiting}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-sky-500/25 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Create new room
              </button>
              <button
                type="button"
                onClick={handleJoinGame}
                disabled={isWaiting}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-sky-500/60 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Join with code
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Lobby;

