"use client"

import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { RotateCcw, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

const EMOJIS = ["🎮", "🎲", "🎯", "🎪", "🎨", "🎭", "🎤", "🎧"]

interface Card {
  id: number
  emoji: string
  isFlipped: boolean
  isMatched: boolean
}

export function MemoryGame() {
  const [cards, setCards] = useState<Card[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [bestScore, setBestScore] = useState<number | null>(null)

  const initializeGame = useCallback(() => {
    const shuffledEmojis = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }))
    setCards(shuffledEmojis)
    setFlippedCards([])
    setMoves(0)
    setIsComplete(false)
  }, [])

  useEffect(() => {
    initializeGame()
  }, [initializeGame])

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [first, second] = flippedCards
      const firstCard = cards.find(c => c.id === first)
      const secondCard = cards.find(c => c.id === second)

      if (firstCard && secondCard && firstCard.emoji === secondCard.emoji) {
        // Match found
        setTimeout(() => {
          setCards(prev =>
            prev.map(card =>
              card.id === first || card.id === second
                ? { ...card, isMatched: true }
                : card
            )
          )
          setFlippedCards([])
        }, 500)
      } else {
        // No match
        setTimeout(() => {
          setCards(prev =>
            prev.map(card =>
              card.id === first || card.id === second
                ? { ...card, isFlipped: false }
                : card
            )
          )
          setFlippedCards([])
        }, 1000)
      }
    }
  }, [flippedCards, cards])

  useEffect(() => {
    if (cards.length > 0 && cards.every(card => card.isMatched)) {
      setIsComplete(true)
      if (bestScore === null || moves < bestScore) {
        setBestScore(moves)
      }
    }
  }, [cards, moves, bestScore])

  const handleCardClick = (id: number) => {
    const card = cards.find(c => c.id === id)
    if (!card || card.isFlipped || card.isMatched || flippedCards.length >= 2) {
      return
    }

    setCards(prev =>
      prev.map(c => (c.id === id ? { ...c, isFlipped: true } : c))
    )
    setFlippedCards(prev => [...prev, id])
    
    if (flippedCards.length === 1) {
      setMoves(prev => prev + 1)
    }
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center justify-between w-full max-w-[400px]">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">步数</p>
          <p className="text-2xl font-bold font-mono">{moves}</p>
        </div>
        <Button variant="outline" size="icon" onClick={initializeGame}>
          <RotateCcw className="w-4 h-4" />
        </Button>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">最佳</p>
          <p className="text-2xl font-bold font-mono">{bestScore ?? "-"}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {cards.map(card => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={cn(
              "w-16 h-16 md:w-20 md:h-20 rounded-xl text-3xl md:text-4xl font-bold transition-all duration-300 transform",
              card.isFlipped || card.isMatched
                ? "bg-card border-2 border-border rotate-0"
                : "bg-primary text-primary-foreground hover:scale-105 cursor-pointer",
              card.isMatched && "opacity-50"
            )}
            disabled={card.isFlipped || card.isMatched}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {(card.isFlipped || card.isMatched) ? card.emoji : "?"}
          </button>
        ))}
      </div>

      {isComplete && (
        <div className="flex flex-col items-center gap-4 p-6 bg-card rounded-2xl border border-border shadow-lg">
          <Trophy className="w-12 h-12 text-accent" />
          <p className="text-xl font-bold">恭喜通关!</p>
          <p className="text-muted-foreground">
            你用了 {moves} 步完成游戏
          </p>
          <Button onClick={initializeGame}>再玩一次</Button>
        </div>
      )}

      <p className="text-sm text-muted-foreground text-center">
        翻开两张相同的卡片即可消除
      </p>
    </div>
  )
}
