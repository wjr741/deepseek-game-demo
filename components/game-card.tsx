"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Gamepad2, Brain, Grid3X3, Zap, Pickaxe } from "lucide-react"

const iconMap = {
  snake: Gamepad2,
  memory: Brain,
  "tic-tac-toe": Grid3X3,
  reaction: Zap,
  terraria: Pickaxe,
}

interface GameCardProps {
  title: string
  description: string
  href: string
  iconName: keyof typeof iconMap
  color: string
  delay?: number
}

export function GameCard({ title, description, href, iconName, color, delay = 0 }: GameCardProps) {
  const Icon = iconMap[iconName]
  
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-2xl bg-card border border-border p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={cn(
        "absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-40",
        color
      )} />
      
      <div className="relative">
        <div className={cn(
          "w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110",
          color
        )}>
          <Icon className="w-7 h-7 text-white" />
        </div>
        
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
        
        <div className="mt-4 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          开始游戏
          <svg
            className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  )
}
