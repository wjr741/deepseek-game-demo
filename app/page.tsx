import { Navigation } from "@/components/navigation"
import { GameCard } from "@/components/game-card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Gamepad2, Sparkles } from "lucide-react"
import Link from "next/link"

const featuredGames = [
  {
    title: "矿工传说",
    description: "类泰拉瑞亚风格沙盒挖矿游戏，挖矿升级，击败10个Boss！",
    href: "/games/terraria",
    iconName: "terraria" as const,
    color: "bg-amber-600",
  },
  {
    title: "贪吃蛇",
    description: "经典的贪吃蛇游戏，控制小蛇吃到更多食物，挑战你的最高分！",
    href: "/games/snake",
    iconName: "snake" as const,
    color: "bg-emerald-500",
  },
  {
    title: "记忆翻牌",
    description: "翻开卡片找到配对，锻炼你的记忆力，看看你能用最少步数完成吗？",
    href: "/games/memory",
    iconName: "memory" as const,
    color: "bg-blue-500",
  },
  {
    title: "井字棋",
    description: "经典的双人对战游戏，和朋友一起来一场脑力对决！",
    href: "/games/tic-tac-toe",
    iconName: "tic-tac-toe" as const,
    color: "bg-orange-500",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              探索精彩小游戏
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance">
              <span className="block">创意无限</span>
              <span className="block text-muted-foreground">乐趣无穷</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 text-pretty">
              在这里，你可以体验各种有趣的小游戏，放松身心，挑战自我。
              每一个游戏都是一次新的冒险。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/games">
                  开始游戏
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                <Link href="/about">
                  了解更多
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="py-20 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">精选游戏</h2>
              <p className="text-muted-foreground">挑选你喜欢的游戏开始体验</p>
            </div>
            <Button asChild variant="ghost" className="hidden md:flex">
              <Link href="/games">
                查看全部
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredGames.map((game, index) => (
              <GameCard key={game.href} {...game} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "5+", label: "精选游戏" },
              { value: "∞", label: "无限乐趣" },
              { value: "0", label: "广告打扰" },
              { value: "100%", label: "免费畅玩" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground p-12 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:20px_20px] opacity-50" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">准备好开始了吗？</h2>
              <p className="text-lg opacity-90 mb-8">
                选择一个游戏，开始你的冒险之旅
              </p>
              <Button asChild variant="secondary" size="lg" className="rounded-full px-8">
                <Link href="/games">
                  立即开始
                  <Gamepad2 className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-5 h-5" />
            <span className="font-bold">GameZone</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 GameZone. 用心创造快乐。
          </p>
        </div>
      </footer>
    </div>
  )
}
