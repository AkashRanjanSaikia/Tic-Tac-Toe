import { useEffect, useRef, useState } from 'react'
import { socket } from '../socket'

const Board = ({ roomId }) => {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [symbol, setSymbol] = useState(null)
  const [winner, setWinner] = useState(null)
  const [isDraw, setIsDraw] = useState(false)
  const [isMyTurn, setIsMyTurn] = useState(false)
  const [winningLine, setWinningLine] = useState(null)
  const hasRequestedStateRef = useRef(false)

  useEffect(() => {
    if (!roomId) return

    const handleGameState = (state) => {
      if (state.roomId !== roomId) return
      setBoard(state.board)
      setSymbol(state.symbol)
      setWinner(state.winner)
      setIsDraw(state.isDraw)
      setWinningLine(state.winningLine || null)
      const myTurn = state.symbol === state.turn && !state.winner && !state.isDraw
      setIsMyTurn(myTurn)
    }

    const handleMoveMade = (state) => {
      setBoard(state.board)
      setWinner(null)
      setIsDraw(false)
      setWinningLine(null)
      const myTurn = symbol && symbol === state.turn
      setIsMyTurn(myTurn)
    }

    const handleGameOver = (state) => {
      setBoard(state.board)
      setWinner(state.winner)
      setIsDraw(state.isDraw)
      setWinningLine(state.winningLine || null)
      setIsMyTurn(false)
    }

    const handleGameReset = (state) => {
      setBoard(state.board)
      setWinner(null)
      setIsDraw(false)
      setWinningLine(null)
      const myTurn = symbol && symbol === state.turn
      setIsMyTurn(myTurn)
    }

    socket.on('game_state', handleGameState)
    socket.on('move_made', handleMoveMade)
    socket.on('game_over', handleGameOver)
    socket.on('game_reset', handleGameReset)

    if (!hasRequestedStateRef.current) {
      if (!socket.connected) {
        socket.connect()
      }
      socket.emit('request_state', { roomId })
      hasRequestedStateRef.current = true
    }

    return () => {
      socket.off('game_state', handleGameState)
      socket.off('move_made', handleMoveMade)
      socket.off('game_over', handleGameOver)
      socket.off('game_reset', handleGameReset)
    }
  }, [roomId, symbol])

  const handleCellClick = (index) => {
    if (!roomId) return
    if (!symbol) return
    if (!isMyTurn) return
    if (board[index]) return
    if (winner || isDraw) return

    setIsMyTurn(false)
    socket.emit('make_move', { roomId, index })
  }

  const handleReset = () => {
    if (!roomId) return
    socket.emit('reset_game', { roomId })
  }

  const status = winner
    ? winner === symbol
      ? 'You win!'
      : 'You lose!'
    : isDraw
      ? 'Draw!'
      : !symbol
        ? 'Waiting for opponent...'
        : isMyTurn
          ? `Your turn (${symbol})`
          : 'Waiting for opponent...'

  return (
    <section className="w-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight">Game</h2>
        <p className="text-sm font-medium text-slate-100/90">{status}</p>
      </div>

      <div className="board">
        {board.map((value, index) => {
          const isWinningCell =
            Array.isArray(winningLine) && winningLine.includes(index)

          const cellClasses = isWinningCell
            ? 'cell border-emerald-400 bg-emerald-500/20'
            : 'cell'

          return (
            <button
              key={index}
              type="button"
              className={cellClasses}
              onClick={() => handleCellClick(index)}
            >
              {value}
            </button>
          )
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleReset}
          className="rounded-full bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 shadow-sm hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          New game
        </button>
        <p className="text-xs text-slate-400">
          Playing as{' '}
          <span className="font-semibold text-slate-100">
            {symbol ?? '-'}
          </span>
        </p>
      </div>
    </section>
  )
}

export default Board
