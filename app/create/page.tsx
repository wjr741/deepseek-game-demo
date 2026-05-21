"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { 
  Lightbulb, 
  Code2, 
  Palette, 
  Rocket, 
  CheckCircle2,
  ArrowRight,
  Gamepad2,
  Brain,
  Zap,
  Heart
} from "lucide-react"
import Link from "next/link"

const gameIdeas = [
  {
    icon: Gamepad2,
    title: "俄罗斯方块",
    description: "经典的方块下落消除游戏，考验你的空间想象力和手速。",
    difficulty: "中等",
    status: "规划中",
  },
  {
    icon: Brain,
    title: "数独",
    description: "用数字填满 9×9 的格子，每行、每列和每个 3×3 的小格子都包含 1-9。",
    difficulty: "困难",
    status: "规划中",
  },
  {
    icon: Zap,
    title: "打字练习",
    description: "提高你的打字速度和准确率，成为键盘高手。",
    difficulty: "简单",
    status: "规划中",
  },
  {
    icon: Heart,
    title: "2048",
    description: "滑动合并相同数字，目标是得到 2048！",
    difficulty: "简单",
    status: "规划中",
  },
]

const developmentSteps = [
  {
    icon: Lightbulb,
    title: "创意构思",
    description: "从一个有趣的想法开始，思考游戏的核心玩法和目标。",
  },
  {
    icon: Palette,
    title: "设计界面",
    description: "设计直观易用的界面，让玩家能够快速上手。",
  },
  {
    icon: Code2,
    title: "编写代码",
    description: "使用现代 Web 技术实现游戏逻辑和交互效果。",
  },
  {
    icon: Rocket,
    title: "测试发布",
    description: "反复测试优化，确保游戏流畅稳定后发布上线。",
  },
]

export default function CreatePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">游戏创造</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              了解我们如何创造游戏，以及即将推出的新游戏
            </p>
          </div>
          
          {/* Development Process */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold mb-8 text-center">游戏开发流程</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {developmentSteps.map((step, index) => {
                const Icon = step.icon
                return (
                  <Card key={step.title} className="p-6 relative overflow-hidden group hover:shadow-lg transition-shadow">
                    <div className="absolute top-4 right-4 text-6xl font-bold text-muted/20">
                      {index + 1}
                    </div>
                    <div className="relative">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </Card>
                )
              })}
            </div>
          </section>
          
          {/* Current Games */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold mb-8 text-center">已上线游戏</h2>
            <div className="bg-card rounded-2xl border border-border p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { name: "贪吃蛇", href: "/games/snake" },
                  { name: "记忆翻牌", href: "/games/memory" },
                  { name: "井字棋", href: "/games/tic-tac-toe" },
                  { name: "反应测试", href: "/games/reaction" },
                ].map((game) => (
                  <Link
                    key={game.name}
                    href={game.href}
                    className="flex items-center gap-2 p-4 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors group"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="font-medium">{game.name}</span>
                    <ArrowRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
          
          {/* Upcoming Games */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold mb-8 text-center">即将推出</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {gameIdeas.map((game) => {
                const Icon = game.icon
                return (
                  <Card key={game.title} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-accent" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-bold">{game.title}</h3>
                          <span className="px-3 py-1 bg-muted rounded-full text-xs font-medium text-muted-foreground">
                            {game.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{game.description}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">难度:</span>
                          <span className="text-xs font-medium">{game.difficulty}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          </section>
          
          {/* Suggestion Box */}
          <section>
            <div className="bg-primary text-primary-foreground rounded-3xl p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">有游戏创意？</h2>
              <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">
                我们欢迎任何有趣的游戏想法！如果你有好的创意，欢迎告诉我们。
              </p>
              <Button variant="secondary" size="lg" className="rounded-full px-8">
                分享你的想法
              </Button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
