"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

const TerrariaGame = dynamic(
  () => import("@/components/games/terraria-game"),
  { ssr: false }
)

export default function TerrariaPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Link 
          href="/games" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          返回游戏大厅
        </Link>
        
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-2">矿工传说</h1>
          <p className="text-muted-foreground mb-6">
            类泰拉瑞亚风格的横版沙盒挖矿游戏，挖掘矿石、升级装备、击败 Boss！
          </p>
          
          <TerrariaGame />
          
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">操作说明</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li><span className="text-foreground font-medium">WASD / 方向键</span> - 移动和跳跃</li>
                <li><span className="text-foreground font-medium">鼠标左键</span> - 挖掘方块（范围内）</li>
                <li><span className="text-foreground font-medium">R 键</span> - 攻击</li>
                <li><span className="text-foreground font-medium">E 键</span> - 打开/关闭商店</li>
                <li><span className="text-foreground font-medium">B 键</span> - 召唤 Boss</li>
                <li><span className="text-foreground font-medium">Q 键</span> - 打开/关闭技能面板</li>
                <li><span className="text-foreground font-medium">1-4 键</span> - 使用技能</li>
              </ul>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">游戏目标</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>挖掘矿石获取金币</li>
                <li>升级矿镐以挖掘更硬的矿石</li>
                <li>购买武器和防具增强战斗力</li>
                <li>击败深处出现的 10 个强力 Boss</li>
                <li>越深的地方矿石越稀有，Boss 越强大！</li>
              </ul>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">矿石分布</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li><span className="inline-block w-4 h-4 rounded mr-2" style={{backgroundColor: "#8B4513"}}></span>泥土 - 表层</li>
                <li><span className="inline-block w-4 h-4 rounded mr-2" style={{backgroundColor: "#B87333"}}></span>铜矿 - 深度 5+</li>
                <li><span className="inline-block w-4 h-4 rounded mr-2" style={{backgroundColor: "#A0A0A0"}}></span>铁矿 - 深度 15+</li>
                <li><span className="inline-block w-4 h-4 rounded mr-2" style={{backgroundColor: "#C0C0C0"}}></span>银矿 - 深度 30+</li>
                <li><span className="inline-block w-4 h-4 rounded mr-2" style={{backgroundColor: "#FFD700"}}></span>金矿 - 深度 45+</li>
                <li><span className="inline-block w-4 h-4 rounded mr-2" style={{backgroundColor: "#00FFFF"}}></span>钻石 - 深度 60+</li>
              </ul>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Boss 列表</h2>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>1. 史莱姆王 (深度10+) - HP: 200</li>
                <li>2. 骷髅弓手 (深度15+) - HP: 400</li>
                <li>3. 地底蠕虫 (深度20+) - HP: 700</li>
                <li>4. 岩石巨人 (深度28+) - HP: 1200</li>
                <li>5. 熔岩史莱姆 (深度35+) - HP: 1800</li>
                <li>6. 黑暗骑士 (深度42+) - HP: 2500</li>
                <li>7. 水晶守卫 (深度50+) - HP: 3500</li>
                <li>8. 深渊领主 (深度58+) - HP: 5000</li>
                <li>9. 钻石龙 (深度68+) - HP: 8000</li>
                <li>10. 世界终结者 (深度75+) - HP: 15000</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
