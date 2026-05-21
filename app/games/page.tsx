import { Navigation } from "@/components/navigation"
import { GameCard } from "@/components/game-card"

const allGames = [
  {
    title: "矿工传说",
    description: "类泰拉瑞亚风格的横版沙盒挖矿游戏！挖掘矿石获取金币，升级装备，击败10个强力Boss。越深入地下，矿石越稀有，挑战越刺激！",
    href: "/games/terraria",
    iconName: "terraria" as const,
    color: "bg-amber-600",
  },
  {
    title: "贪吃蛇",
    description: "经典的贪吃蛇游戏，使用方向键或 WASD 控制小蛇方向，吃到食物可以变长并获得分数。小心不要撞到墙壁或自己的身体！",
    href: "/games/snake",
    iconName: "snake" as const,
    color: "bg-emerald-500",
  },
  {
    title: "记忆翻牌",
    description: "翻开卡片寻找配对的图案。考验你的记忆力，尝试用最少的步数完成所有配对。适合锻炼大脑的休闲游戏。",
    href: "/games/memory",
    iconName: "memory" as const,
    color: "bg-blue-500",
  },
  {
    title: "井字棋",
    description: "经典的双人对战游戏。轮流在 3x3 的格子中放置你的标记，先连成一条直线（横、竖或斜）的玩家获胜！",
    href: "/games/tic-tac-toe",
    iconName: "tic-tac-toe" as const,
    color: "bg-orange-500",
  },
  {
    title: "反应测试",
    description: "测试你的反应速度！等待屏幕变绿后尽快点击。记录你的最佳成绩，挑战自己的反应极限。",
    href: "/games/reaction",
    iconName: "reaction" as const,
    color: "bg-pink-500",
  },
]

export default function GamesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">游戏大厅</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              选择你喜欢的游戏开始体验，每个游戏都有详细的说明和操作指南。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allGames.map((game, index) => (
              <GameCard key={game.href} {...game} delay={index * 100} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
