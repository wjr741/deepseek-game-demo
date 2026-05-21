"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

type Player = "X" | "O" | null
type Board = Player[]

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6], // Diagonals
]

function checkWinner(board: Board): Player {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }
  return null
}

export function TicTacToe() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X")
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 })

  const winner = checkWinner(board)
  const isDraw = !winner && board.every(cell => cell !== null)
  const gameOver = winner || isDraw

  const handleCellClick = (index: number) => {
    if (board[index] || gameOver) return

    const newBoard = [...board]
    newBoard[index] = currentPlayer
    setBoard(newBoard)

    const newWinner = checkWinner(newBoard)
    if (newWinner) {
      setScores(prev => ({ ...prev, [newWinner]: prev[newWinner] + 1 }))
    } else if (newBoard.every(cell => cell !== null)) {
      setScores(prev => ({ ...prev, draws: prev.draws + 1 }))
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X")
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer("X")
  }

  const resetScores = () => {
    resetGame()
    setScores({ X: 0, O: 0, draws: 0 })
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center justify-between w-full max-w-[320px]">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">玩家 X</p>
          <p className="text-2xl font-bold font-mono">{scores.X}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">平局</p>
          <p className="text-2xl font-bold font-mono">{scores.draws}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">玩家 O</p>
          <p className="text-2xl font-bold font-mono">{scores.O}</p>
        </div>
      </div>

      <div className="relative">
        <div className="grid grid-cols-3 gap-2">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              className={cn(
                "w-24 h-24 md:w-28 md:h-28 rounded-xl text-4xl md:text-5xl font-bold transition-all",
                "bg-card border-2 border-border hover:border-primary/50",
                !cell && !gameOver && "hover:bg-secondary cursor-pointer",
                cell === "X" && "text-primary",
                cell === "O" && "text-accent"
              )}
              disabled={!!cell || gameOver}
            >
              {cell}
            </button>
          ))}
        </div>

        {gameOver && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center gap-4">
            <p className="text-2xl font-bold">
              {winner ? `玩家 ${winner} 获胜!` : "平局!"}
            </p>
            <Button onClick={resetGame}>再来一局</Button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        {!gameOver && (
          <p className="text-muted-foreground">
            当前回合: <span className={cn(
              "font-bold",
              currentPlayer === "X" ? "text-primary" : "text-accent"
            )}>{currentPlayer}</span>
          </p>
        )}
        <Button variant="outline" size="sm" onClick={resetScores}>
          <RotateCcw className="w-4 h-4 mr-2" />
          重置分数
        </Button>
      </div>

      <p className="text-sm text-muted-foreground text-center">
        双人对战，先连成三个即可获胜
      </p>
    </div>
  )
}
