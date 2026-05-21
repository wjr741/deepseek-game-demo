"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { RotateCcw, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

type GameState = "waiting" | "ready" | "go" | "clicked" | "too-early"

export function ReactionGame() {
  const [gameState, setGameState] = useState<GameState>("waiting")
  const [startTime, setStartTime] = useState(0)
  const [reactionTime, setReactionTime] = useState<number | null>(null)
  const [bestTime, setBestTime] = useState<number | null>(null)
  const [attempts, setAttempts] = useState<number[]>([])
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const startGame = useCallback(() => {
    setGameState("ready")
    setReactionTime(null)

    const delay = Math.random() * 3000 + 2000 // 2-5 seconds
    timeoutRef.current = setTimeout(() => {
      setGameState("go")
      setStartTime(Date.now())
    }, delay)
  }, [])

  const handleClick = useCallback(() => {
    if (gameState === "waiting") {
      startGame()
    } else if (gameState === "ready") {
      // Clicked too early
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      setGameState("too-early")
    } else if (gameState === "go") {
      const time = Date.now() - startTime
      setReactionTime(time)
      setGameState("clicked")
      setAttempts(prev => [...prev.slice(-4), time])
      if (bestTime === null || time < bestTime) {
        setBestTime(time)
      }
    } else if (gameState === "clicked" || gameState === "too-early") {
      startGame()
    }
  }, [gameState, startTime, bestTime, startGame])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const averageTime = attempts.length > 0
    ? Math.round(attempts.reduce((a, b) => a + b, 0) / attempts.length)
    : null

  const getBackgroundColor = () => {
    switch (gameState) {
      case "waiting": return "bg-secondary"
      case "ready": return "bg-destructive"
      case "go": return "bg-green-500"
      case "clicked": return "bg-primary"
      case "too-early": return "bg-orange-500"
      default: return "bg-secondary"
    }
  }

  const getMessage = () => {
    switch (gameState) {
      case "waiting": return "点击开始"
      case "ready": return "等待绿色..."
      case "go": return "点击!"
      case "clicked": return `${reactionTime} 毫秒`
      case "too-early": return "太早了!"
      default: return ""
    }
  }

  const getSubMessage = () => {
    switch (gameState) {
      case "waiting": return "测试你的反应速度"
      case "ready": return "当屏幕变绿时点击"
      case "go": return "快点击!"
      case "clicked": return "点击再试一次"
      case "too-early": return "点击重新开始"
      default: return ""
    }
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center justify-between w-full max-w-[400px]">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">平均</p>
          <p className="text-2xl font-bold font-mono">
            {averageTime !== null ? `${averageTime}ms` : "-"}
          </p>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            setAttempts([])
            setBestTime(null)
            setGameState("waiting")
            setReactionTime(null)
          }}
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">最佳</p>
          <p className="text-2xl font-bold font-mono">
            {bestTime !== null ? `${bestTime}ms` : "-"}
          </p>
        </div>
      </div>

      <button
        onClick={handleClick}
        className={cn(
          "w-full max-w-[400px] h-64 rounded-2xl transition-all duration-200 flex flex-col items-center justify-center gap-2 cursor-pointer",
          getBackgroundColor(),
          gameState === "go" && "scale-[1.02]",
          (gameState === "waiting" || gameState === "ready") && "text-foreground",
          (gameState === "go" || gameState === "clicked" || gameState === "too-early") && "text-white"
        )}
      >
        {gameState === "go" && <Zap className="w-12 h-12 animate-pulse" />}
        <span className="text-3xl md:text-4xl font-bold">{getMessage()}</span>
        <span className="text-sm opacity-80">{getSubMessage()}</span>
      </button>

      {attempts.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {attempts.map((time, index) => (
            <span
              key={index}
              className={cn(
                "px-3 py-1 rounded-full text-sm font-mono",
                time === bestTime
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-secondary-foreground"
              )}
            >
              {time}ms
            </span>
          ))}
        </div>
      )}

      <p className="text-sm text-muted-foreground text-center">
        当屏幕变绿时尽快点击
      </p>
    </div>
  )
}
