import { Navigation } from "@/components/navigation"
import { MemoryGame } from "@/components/games/memory-game"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Brain } from "lucide-react"
import Link from "next/link"

export default function MemoryPage() {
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
            <div className="w-14 h-14 rounded-xl bg-blue-500 flex items-center justify-center">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">记忆翻牌</h1>
              <p className="text-muted-foreground">锻炼你的记忆力</p>
            </div>
          </div>
          
          <div className="bg-card rounded-3xl border border-border p-8 mb-8">
            <MemoryGame />
          </div>
          
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-xl font-bold mb-4">游戏说明</h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground mb-1">游戏目标</h3>
                <p>找出所有配对的卡片，用最少的步数完成游戏。</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">操作方式</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>点击任意一张卡片将其翻开</li>
                  <li>再点击另一张卡片进行配对</li>
                  <li>如果两张卡片相同，它们会保持翻开状态</li>
                  <li>如果不同，两张卡片会翻回去</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">游戏技巧</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>记住每张卡片的位置</li>
                  <li>尝试系统地翻开卡片，而不是随机点击</li>
                  <li>注意力集中，观察每次翻开的图案</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
