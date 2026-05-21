import { Navigation } from "@/components/navigation"
import { Gamepad2, Heart, Sparkles, Users, Zap, Shield } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "即时体验",
    description: "无需下载安装，打开网页即可畅玩所有游戏。",
  },
  {
    icon: Shield,
    title: "安全可靠",
    description: "所有游戏都在浏览器中运行，不收集任何个人信息。",
  },
  {
    icon: Users,
    title: "多人互动",
    description: "部分游戏支持双人对战，和朋友一起享受乐趣。",
  },
  {
    icon: Heart,
    title: "用心设计",
    description: "每个游戏都经过精心设计，带来最佳游戏体验。",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary text-primary-foreground mb-6">
              <Gamepad2 className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">关于 GameZone</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              一个简单、有趣、免费的在线小游戏平台
            </p>
          </div>
          
          <div className="prose prose-lg max-w-none mb-16">
            <div className="bg-card rounded-2xl border border-border p-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-accent" />
                我们的理念
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                GameZone 诞生于一个简单的想法：让每个人都能轻松享受游戏的乐趣。
                我们相信游戏不仅仅是消遣，更是放松身心、锻炼思维、增进友谊的方式。
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                在这里，你可以找到各种经典的小游戏——从考验反应速度的反应测试，
                到锻炼记忆力的翻牌游戏，再到和朋友对战的井字棋。
                每一个游戏都经过精心设计，确保你能获得最佳的游戏体验。
              </p>
              <p className="text-muted-foreground leading-relaxed">
                我们承诺：GameZone 永远免费，永远无广告打扰，永远尊重你的隐私。
                因为我们相信，快乐不应该有门槛。
              </p>
            </div>
          </div>
          
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">为什么选择我们</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <div
                    key={feature.title}
                    className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
          
          <div className="bg-card rounded-2xl border border-border p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">游戏列表</h2>
            <p className="text-muted-foreground mb-6">
              我们目前提供以下游戏，未来会持续增加更多精彩内容：
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["贪吃蛇", "记忆翻牌", "井字棋", "反应测试"].map((game) => (
                <span
                  key={game}
                  className="px-4 py-2 bg-secondary rounded-full text-sm font-medium"
                >
                  {game}
                </span>
              ))}
              <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
                更多游戏开发中...
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
