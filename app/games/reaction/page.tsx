import { Navigation } from "@/components/navigation"
import { ReactionGame } from "@/components/games/reaction-game"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Zap } from "lucide-react"
import Link from "next/link"

export default function ReactionPage() {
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
            <div className="w-14 h-14 rounded-xl bg-pink-500 flex items-center justify-center">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">反应测试</h1>
              <p className="text-muted-foreground">测试你的反应速度</p>
            </div>
          </div>
          
          <div className="bg-card rounded-3xl border border-border p-8 mb-8">
            <ReactionGame />
          </div>
          
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-xl font-bold mb-4">游戏说明</h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground mb-1">游戏目标</h3>
                <p>测试你的反应速度，在屏幕变绿后尽快点击。</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">操作方式</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>点击开始按钮开始游戏</li>
                  <li>等待屏幕从红色变为绿色</li>
                  <li>看到绿色后立即点击</li>
                  <li>系统会记录你的反应时间</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">参考标准</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>{"< 200ms：优秀！反应非常快"}</li>
                  <li>{"200-300ms：良好，属于正常水平"}</li>
                  <li>{"300-400ms：一般，还可以继续练习"}</li>
                  <li>{"> 400ms：需要多练习提高反应速度"}</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">注意事项</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>不要在红色时点击，否则算太早</li>
                  <li>保持专注，眼睛盯着屏幕</li>
                  <li>多次测试取平均值更准确</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
