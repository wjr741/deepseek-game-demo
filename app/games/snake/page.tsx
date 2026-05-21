import { Navigation } from "@/components/navigation"
import { SnakeGame } from "@/components/games/snake-game"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Gamepad2 } from "lucide-react"
import Link from "next/link"

export default function SnakePage() {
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
            <div className="w-14 h-14 rounded-xl bg-emerald-500 flex items-center justify-center">
              <Gamepad2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">贪吃蛇</h1>
              <p className="text-muted-foreground">经典街机游戏</p>
            </div>
          </div>
          
          <div className="bg-card rounded-3xl border border-border p-8 mb-8">
            <SnakeGame />
          </div>
          
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-xl font-bold mb-4">游戏说明</h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground mb-1">游戏目标</h3>
                <p>控制小蛇吃到尽可能多的食物，每吃一个食物得 10 分，同时蛇身会变长。</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">操作方式</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>使用键盘方向键（↑↓←→）控制方向</li>
                  <li>或使用 W、A、S、D 键</li>
                  <li>移动端可使用屏幕上的方向按钮</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">游戏规则</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>撞到墙壁会导致游戏结束</li>
                  <li>撞到自己的身体也会游戏结束</li>
                  <li>蛇不能掉头（不能直接向相反方向移动）</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
