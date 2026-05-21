import { Navigation } from "@/components/navigation"
import { TicTacToe } from "@/components/games/tic-tac-toe"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Grid3X3 } from "lucide-react"
import Link from "next/link"

export default function TicTacToePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-28 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/games">
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回游戏列表
            </Link>
          </Button>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-orange-500 flex items-center justify-center">
              <Grid3X3 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">井字棋</h1>
              <p className="text-muted-foreground">经典双人对战</p>
            </div>
          </div>
          
          <div className="bg-card rounded-3xl border border-border p-8 mb-8">
            <TicTacToe />
          </div>
          
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-xl font-bold mb-4">游戏说明</h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground mb-1">游戏目标</h3>
                <p>在 3×3 的格子中，先将三个相同标记连成一线的玩家获胜。</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">操作方式</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>两位玩家轮流在空格中放置自己的标记</li>
                  <li>X 玩家先手，O 玩家后手</li>
                  <li>点击空格即可放置标记</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">获胜条件</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>横向三个连成一线</li>
                  <li>纵向三个连成一线</li>
                  <li>对角线三个连成一线</li>
                  <li>如果所有格子都被填满但无人获胜，则为平局</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">游戏技巧</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>尽量占据中心位置</li>
                  <li>注意防守对手的连线</li>
                  <li>创造同时有两个获胜可能的局面</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
