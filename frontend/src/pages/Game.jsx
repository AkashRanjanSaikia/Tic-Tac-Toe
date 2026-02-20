import { useParams } from 'react-router-dom'
import Board from './Board.jsx'

function Game() {
  const { roomId } = useParams()

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-50">
      <section className="w-full max-w-md">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl backdrop-blur">
          <header className="mb-6 text-center">
            <h1 className="text-3xl font-bold tracking-tight">Tic-Tac-Toe</h1>
            <p className="mt-2 text-sm text-slate-400">
              Play a quick game of X and O with a friend.
            </p>
          </header>
          <Board roomId={roomId} />
        </div>
      </section>
    </main>
  )
}

export default Game
