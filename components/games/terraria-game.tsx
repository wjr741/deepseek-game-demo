"use client"

import { useEffect, useRef, useState, useCallback } from "react"

// 游戏常量
const TILE_SIZE = 32
const WORLD_WIDTH = 100
const WORLD_HEIGHT = 80
const GRAVITY = 0.5
const JUMP_FORCE = -12
const MOVE_SPEED = 5

// 矿石类型
const TILE_TYPES = {
  AIR: 0,
  DIRT: 1,
  STONE: 2,
  COPPER: 3,
  IRON: 4,
  SILVER: 5,
  GOLD: 6,
  DIAMOND: 7,
  BEDROCK: 8,
  CHEST: 9,
  GRASS: 10,
}

// 矿石颜色和纹理
const TILE_COLORS: Record<number, { main: string; highlight: string; shadow: string }> = {
  [TILE_TYPES.AIR]: { main: "transparent", highlight: "transparent", shadow: "transparent" },
  [TILE_TYPES.DIRT]: { main: "#8B5A2B", highlight: "#A0724F", shadow: "#6B4423" },
  [TILE_TYPES.STONE]: { main: "#6B6B6B", highlight: "#8A8A8A", shadow: "#4A4A4A" },
  [TILE_TYPES.COPPER]: { main: "#B87333", highlight: "#D4915C", shadow: "#8B5A25" },
  [TILE_TYPES.IRON]: { main: "#8A8A9A", highlight: "#B0B0C0", shadow: "#5A5A6A" },
  [TILE_TYPES.SILVER]: { main: "#C0C0D0", highlight: "#E8E8F0", shadow: "#9090A0" },
  [TILE_TYPES.GOLD]: { main: "#FFD700", highlight: "#FFE855", shadow: "#B8960A" },
  [TILE_TYPES.DIAMOND]: { main: "#88DDFF", highlight: "#CCFFFF", shadow: "#44AACC" },
  [TILE_TYPES.BEDROCK]: { main: "#1a1a1a", highlight: "#2a2a2a", shadow: "#0a0a0a" },
  [TILE_TYPES.CHEST]: { main: "#8B4513", highlight: "#CD853F", shadow: "#5D2E0D" },
  [TILE_TYPES.GRASS]: { main: "#4A7C23", highlight: "#6B9F3A", shadow: "#3A5C1A" },
}

// 矿石价值
const TILE_VALUES: Record<number, number> = {
  [TILE_TYPES.DIRT]: 1,
  [TILE_TYPES.STONE]: 2,
  [TILE_TYPES.COPPER]: 10,
  [TILE_TYPES.IRON]: 25,
  [TILE_TYPES.SILVER]: 50,
  [TILE_TYPES.GOLD]: 100,
  [TILE_TYPES.DIAMOND]: 250,
  [TILE_TYPES.GRASS]: 1,
}

// 矿石硬度
const TILE_HARDNESS: Record<number, number> = {
  [TILE_TYPES.DIRT]: 1,
  [TILE_TYPES.STONE]: 2,
  [TILE_TYPES.COPPER]: 3,
  [TILE_TYPES.IRON]: 4,
  [TILE_TYPES.SILVER]: 5,
  [TILE_TYPES.GOLD]: 6,
  [TILE_TYPES.DIAMOND]: 7,
  [TILE_TYPES.BEDROCK]: 999,
  [TILE_TYPES.CHEST]: 1,
  [TILE_TYPES.GRASS]: 1,
}

// 矿镐数据
const PICKAXES = [
  { name: "木镐", power: 1, price: 0, color: "#8B4513" },
  { name: "铜镐", power: 2, price: 100, color: "#B87333" },
  { name: "铁镐", power: 3, price: 500, color: "#8A8A9A" },
  { name: "银镐", power: 5, price: 1500, color: "#C0C0D0" },
  { name: "金镐", power: 7, price: 4000, color: "#FFD700" },
  { name: "钻石镐", power: 10, price: 10000, color: "#88DDFF" },
]

// 武器数据
const WEAPONS = [
  { name: "木剑", damage: 5, attackSpeed: 1, price: 0, color: "#8B4513", length: 20 },
  { name: "铜剑", damage: 10, attackSpeed: 1, price: 150, color: "#B87333", length: 24 },
  { name: "铁剑", damage: 18, attackSpeed: 1.1, price: 600, color: "#8A8A9A", length: 28 },
  { name: "银剑", damage: 30, attackSpeed: 1.2, price: 2000, color: "#C0C0D0", length: 32 },
  { name: "金剑", damage: 50, attackSpeed: 1.3, price: 5000, color: "#FFD700", length: 36 },
  { name: "钻石剑", damage: 80, attackSpeed: 1.5, price: 12000, color: "#88DDFF", length: 40 },
  { name: "传说之剑", damage: 150, attackSpeed: 2, price: 30000, color: "#FF6B6B", length: 48 },
]

// 防具数据
const ARMORS = [
  { name: "布衣", defense: 0, price: 0, color: "#DEB887" },
  { name: "铜甲", defense: 5, price: 200, color: "#B87333" },
  { name: "铁甲", defense: 12, price: 800, color: "#8A8A9A" },
  { name: "银甲", defense: 25, price: 2500, color: "#C0C0D0" },
  { name: "金甲", defense: 45, price: 6000, color: "#FFD700" },
  { name: "钻石甲", defense: 80, price: 15000, color: "#88DDFF" },
]

// 消耗品数据
const CONSUMABLES = [
  { name: "小型生命药水", heal: 30, price: 20, color: "#FF6B6B" },
  { name: "中型生命药水", heal: 80, price: 60, color: "#FF4444" },
  { name: "大型生命药水", heal: 200, price: 150, color: "#FF0000" },
  { name: "力量药水", buff: "strength", duration: 30, price: 100, color: "#FF8800" },
  { name: "防御药水", buff: "defense", duration: 30, price: 100, color: "#4488FF" },
  { name: "速度药水", buff: "speed", duration: 30, price: 80, color: "#44FF88" },
]

// 技能数据
const SKILLS = [
  { name: "重击", description: "下次攻击造成3倍伤害", cooldown: 15, manaCost: 20 },
  { name: "治愈", description: "恢复50点生命", cooldown: 20, manaCost: 30 },
  { name: "冲刺", description: "快速向前冲刺", cooldown: 8, manaCost: 15 },
  { name: "护盾", description: "5秒内免疫伤害", cooldown: 30, manaCost: 50 },
]

// 小怪数据
const MONSTERS = [
  { name: "史莱姆", hp: 30, damage: 5, defense: 0, exp: 10, money: 5, color: "#88FF88", size: 24 },
  { name: "蝙蝠", hp: 20, damage: 8, defense: 0, exp: 15, money: 8, color: "#8844AA", size: 20 },
  { name: "骷髅", hp: 50, damage: 12, defense: 3, exp: 25, money: 15, color: "#FFFAF0", size: 28 },
  { name: "僵尸", hp: 80, damage: 15, defense: 5, exp: 35, money: 25, color: "#5A8A5A", size: 30 },
  { name: "恶魔眼", hp: 60, damage: 18, defense: 2, exp: 40, money: 30, color: "#FF4444", size: 26 },
  { name: "地狱蝙蝠", hp: 100, damage: 25, defense: 8, exp: 60, money: 50, color: "#FF6600", size: 24 },
]

// Boss数据
const BOSSES = [
  { name: "史莱姆王", hp: 200, damage: 10, defense: 2, reward: 500, minDepth: 10, color: "#00FF00", size: 56, pattern: "bounce" },
  { name: "骷髅弓手", hp: 400, damage: 18, defense: 5, reward: 1200, minDepth: 15, color: "#FFFAF0", size: 48, pattern: "ranged" },
  { name: "地底蠕虫", hp: 700, damage: 25, defense: 8, reward: 2500, minDepth: 20, color: "#8B4513", size: 64, pattern: "charge" },
  { name: "岩石巨人", hp: 1200, damage: 35, defense: 15, reward: 5000, minDepth: 28, color: "#696969", size: 72, pattern: "slam" },
  { name: "熔岩史莱姆", hp: 1800, damage: 45, defense: 20, reward: 8000, minDepth: 35, color: "#FF4500", size: 60, pattern: "bounce" },
  { name: "黑暗骑士", hp: 2500, damage: 55, defense: 30, reward: 12000, minDepth: 42, color: "#2F2F2F", size: 52, pattern: "dash" },
  { name: "水晶守卫", hp: 3500, damage: 70, defense: 40, reward: 18000, minDepth: 50, color: "#E0FFFF", size: 64, pattern: "teleport" },
  { name: "深渊领主", hp: 5000, damage: 90, defense: 55, reward: 28000, minDepth: 58, color: "#4B0082", size: 68, pattern: "summon" },
  { name: "钻石龙", hp: 8000, damage: 120, defense: 75, reward: 50000, minDepth: 68, color: "#00CED1", size: 80, pattern: "breath" },
  { name: "世界终结者", hp: 15000, damage: 180, defense: 100, reward: 100000, minDepth: 75, color: "#FF0000", size: 96, pattern: "all" },
]

// 宝箱奖励
const CHEST_REWARDS = [
  { type: "money", min: 50, max: 200 },
  { type: "money", min: 100, max: 500 },
  { type: "heal", amount: 50 },
  { type: "exp", min: 30, max: 100 },
]

interface Player {
  x: number
  y: number
  vx: number
  vy: number
  width: number
  height: number
  hp: number
  maxHp: number
  mana: number
  maxMana: number
  money: number
  exp: number
  level: number
  pickaxeLevel: number
  weaponLevel: number
  armorLevel: number
  inventory: Record<string, number>
  isOnGround: boolean
  facingRight: boolean
  isAttacking: boolean
  attackCooldown: number
  buffs: { strength?: number; defense?: number; speed?: number; shield?: number }
  bossesDefeated: boolean[]
  skillCooldowns: number[]
  heavyStrike: boolean
  animationFrame: number
  walkCycle: number
}

interface Monster {
  x: number
  y: number
  hp: number
  maxHp: number
  type: number
  vx: number
  vy: number
  isActive: boolean
  attackCooldown: number
  isOnGround: boolean
  animationFrame: number
}

interface Boss {
  x: number
  y: number
  hp: number
  maxHp: number
  type: number
  vx: number
  vy: number
  isActive: boolean
  attackCooldown: number
  isOnGround: boolean
  phase: number
  patternTimer: number
  animationFrame: number
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  color: string
  size: number
}

interface DamageNumber {
  x: number
  y: number
  value: number
  life: number
  color: string
  isCrit: boolean
}

type GameState = "playing" | "shop" | "dead" | "victory" | "skills"

// 绘制精美的像素风角色
function drawPlayer(
  ctx: CanvasRenderingContext2D, 
  x: number, 
  y: number, 
  player: Player,
  armorColor: string,
  weaponColor: string,
  weaponLength: number
) {
  const { facingRight, isAttacking, attackCooldown, walkCycle, isOnGround } = player
  const dir = facingRight ? 1 : -1
  
  // 动画偏移
  const walkOffset = isOnGround ? Math.sin(walkCycle * 0.3) * 2 : 0
  const breathOffset = Math.sin(Date.now() / 500) * 0.5
  
  ctx.save()
  ctx.translate(x + 12, y + 16)
  if (!facingRight) ctx.scale(-1, 1)
  
  // 阴影
  ctx.fillStyle = "rgba(0,0,0,0.2)"
  ctx.beginPath()
  ctx.ellipse(0, 16, 10, 4, 0, 0, Math.PI * 2)
  ctx.fill()
  
  // 腿部动画
  ctx.fillStyle = "#3B5998"
  const legOffset = walkOffset * 2
  ctx.fillRect(-6, 8, 5, 10 + Math.sin(legOffset) * 2)
  ctx.fillRect(1, 8, 5, 10 - Math.sin(legOffset) * 2)
  
  // 鞋子
  ctx.fillStyle = "#2C2C2C"
  ctx.fillRect(-7, 16, 6, 4)
  ctx.fillRect(0, 16, 6, 4)
  
  // 身体/盔甲
  ctx.fillStyle = armorColor
  ctx.fillRect(-7, -2 + breathOffset, 14, 12)
  
  // 盔甲细节
  ctx.fillStyle = "rgba(255,255,255,0.2)"
  ctx.fillRect(-5, 0 + breathOffset, 2, 8)
  ctx.fillStyle = "rgba(0,0,0,0.2)"
  ctx.fillRect(3, 0 + breathOffset, 2, 8)
  
  // 手臂
  const armAngle = isAttacking || attackCooldown > 0.3 ? -Math.PI / 3 : Math.sin(walkCycle * 0.3) * 0.3
  
  // 后手臂
  ctx.fillStyle = "#FFD3B5"
  ctx.save()
  ctx.translate(-8, 2)
  ctx.rotate(-armAngle)
  ctx.fillRect(-2, 0, 4, 10)
  ctx.restore()
  
  // 前手臂（持武器）
  ctx.save()
  ctx.translate(8, 2)
  ctx.rotate(armAngle)
  ctx.fillStyle = "#FFD3B5"
  ctx.fillRect(-2, 0, 4, 10)
  
  // 武器
  if (isAttacking || attackCooldown > 0.2) {
    ctx.fillStyle = weaponColor
    ctx.fillRect(-2, 8, 4, weaponLength)
    // 剑刃高光
    ctx.fillStyle = "rgba(255,255,255,0.5)"
    ctx.fillRect(-1, 8, 2, weaponLength - 4)
    // 剑柄
    ctx.fillStyle = "#654321"
    ctx.fillRect(-3, 6, 6, 4)
  }
  ctx.restore()
  
  // 头部
  ctx.fillStyle = "#FFD3B5"
  ctx.fillRect(-6, -14, 12, 12)
  
  // 头发
  ctx.fillStyle = "#4A3728"
  ctx.fillRect(-7, -16, 14, 5)
  ctx.fillRect(-7, -14, 3, 3)
  ctx.fillRect(4, -14, 3, 3)
  
  // 眼睛
  ctx.fillStyle = "#FFFFFF"
  ctx.fillRect(1, -10, 4, 3)
  ctx.fillStyle = "#3366CC"
  ctx.fillRect(2, -10, 2, 3)
  ctx.fillStyle = "#000000"
  ctx.fillRect(3, -9, 1, 2)
  
  // 嘴巴
  ctx.fillStyle = "#CC6666"
  ctx.fillRect(1, -5, 3, 1)
  
  // 头盔（如果有高级盔甲）
  if (player.armorLevel >= 2) {
    ctx.fillStyle = armorColor
    ctx.fillRect(-7, -16, 14, 4)
    ctx.fillStyle = "rgba(255,255,255,0.3)"
    ctx.fillRect(-5, -15, 4, 2)
  }
  
  // Buff效果
  if (player.buffs.strength && player.buffs.strength > 0) {
    ctx.strokeStyle = "#FF8800"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(0, 0, 18, 0, Math.PI * 2)
    ctx.stroke()
  }
  if (player.buffs.shield && player.buffs.shield > 0) {
    ctx.strokeStyle = "#4488FF"
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(0, 0, 22, 0, Math.PI * 2)
    ctx.stroke()
  }
  
  ctx.restore()
}

// 绘制怪物
function drawMonster(ctx: CanvasRenderingContext2D, monster: Monster, camera: { x: number, y: number }) {
  const monsterData = MONSTERS[monster.type]
  const x = monster.x - camera.x
  const y = monster.y - camera.y
  const size = monsterData.size
  const bounce = Math.sin(Date.now() / 200 + monster.x) * 3
  
  ctx.save()
  ctx.translate(x + size / 2, y + size / 2 + bounce)
  
  // 阴影
  ctx.fillStyle = "rgba(0,0,0,0.3)"
  ctx.beginPath()
  ctx.ellipse(0, size / 2 - bounce, size / 2, size / 6, 0, 0, Math.PI * 2)
  ctx.fill()
  
  // 身体
  ctx.fillStyle = monsterData.color
  
  if (monsterData.name === "史莱姆") {
    // 史莱姆 - 弹性球体
    ctx.beginPath()
    ctx.ellipse(0, 0, size / 2, size / 2 - 2 + bounce / 2, 0, 0, Math.PI * 2)
    ctx.fill()
    // 高光
    ctx.fillStyle = "rgba(255,255,255,0.4)"
    ctx.beginPath()
    ctx.ellipse(-size / 6, -size / 6, size / 6, size / 8, 0, 0, Math.PI * 2)
    ctx.fill()
  } else if (monsterData.name === "蝙蝠" || monsterData.name === "地狱蝙蝠") {
    // 蝙蝠 - 翅膀动画
    const wingAngle = Math.sin(Date.now() / 100) * 0.5
    ctx.fillRect(-size / 4, -size / 6, size / 2, size / 3)
    // 翅膀
    ctx.save()
    ctx.rotate(wingAngle)
    ctx.fillRect(-size / 2, -size / 8, size / 4, size / 4)
    ctx.restore()
    ctx.save()
    ctx.rotate(-wingAngle)
    ctx.fillRect(size / 4, -size / 8, size / 4, size / 4)
    ctx.restore()
    // 眼睛
    ctx.fillStyle = "#FF0000"
    ctx.fillRect(-size / 8, -size / 8, 3, 3)
    ctx.fillRect(size / 8 - 3, -size / 8, 3, 3)
  } else if (monsterData.name === "骷髅") {
    // 骷髅
    ctx.fillRect(-size / 4, -size / 2, size / 2, size / 2)
    ctx.fillRect(-size / 3, 0, size / 6, size / 2)
    ctx.fillRect(size / 6, 0, size / 6, size / 2)
    // 眼睛
    ctx.fillStyle = "#000000"
    ctx.fillRect(-size / 6, -size / 3, size / 8, size / 8)
    ctx.fillRect(size / 12, -size / 3, size / 8, size / 8)
  } else if (monsterData.name === "僵尸") {
    // 僵尸
    ctx.fillRect(-size / 4, -size / 2, size / 2, size)
    // 手臂伸出
    ctx.fillRect(-size / 2, -size / 4, size / 4, size / 8)
    ctx.fillRect(size / 4, -size / 4, size / 4, size / 8)
    // 眼睛
    ctx.fillStyle = "#FFFF00"
    ctx.fillRect(-size / 8, -size / 3, 4, 4)
    ctx.fillRect(size / 16, -size / 3, 4, 4)
  } else if (monsterData.name === "恶魔眼") {
    // 大眼球
    ctx.beginPath()
    ctx.arc(0, 0, size / 2, 0, Math.PI * 2)
    ctx.fill()
    // 瞳孔
    ctx.fillStyle = "#000000"
    ctx.beginPath()
    ctx.arc(size / 8, 0, size / 4, 0, Math.PI * 2)
    ctx.fill()
    // 高光
    ctx.fillStyle = "#FFFFFF"
    ctx.beginPath()
    ctx.arc(-size / 6, -size / 6, size / 8, 0, Math.PI * 2)
    ctx.fill()
  } else {
    // 默认
    ctx.fillRect(-size / 2, -size / 2, size, size)
  }
  
  // 血条
  const hpPercent = monster.hp / monster.maxHp
  ctx.fillStyle = "#333333"
  ctx.fillRect(-size / 2, -size / 2 - 8, size, 4)
  ctx.fillStyle = hpPercent > 0.5 ? "#44FF44" : hpPercent > 0.25 ? "#FFFF44" : "#FF4444"
  ctx.fillRect(-size / 2, -size / 2 - 8, size * hpPercent, 4)
  
  ctx.restore()
}

// 绘制Boss
function drawBoss(ctx: CanvasRenderingContext2D, boss: Boss, camera: { x: number, y: number }) {
  const bossData = BOSSES[boss.type]
  const x = boss.x - camera.x
  const y = boss.y - camera.y
  const size = bossData.size
  const pulse = Math.sin(Date.now() / 300) * 4
  
  ctx.save()
  ctx.translate(x + size / 2, y + size / 2)
  
  // 光环效果
  const gradient = ctx.createRadialGradient(0, 0, size / 2, 0, 0, size)
  gradient.addColorStop(0, `${bossData.color}44`)
  gradient.addColorStop(1, "transparent")
  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.arc(0, 0, size + pulse, 0, Math.PI * 2)
  ctx.fill()
  
  // Boss身体
  ctx.fillStyle = bossData.color
  
  if (bossData.pattern === "bounce") {
    // 史莱姆类型
    const squash = Math.sin(Date.now() / 200) * 0.1
    ctx.beginPath()
    ctx.ellipse(0, 0, size / 2 * (1 - squash), size / 2 * (1 + squash), 0, 0, Math.PI * 2)
    ctx.fill()
    // 王冠
    ctx.fillStyle = "#FFD700"
    ctx.beginPath()
    ctx.moveTo(-size / 4, -size / 2)
    ctx.lineTo(-size / 6, -size / 2 - 15)
    ctx.lineTo(0, -size / 2)
    ctx.lineTo(size / 6, -size / 2 - 15)
    ctx.lineTo(size / 4, -size / 2)
    ctx.fill()
  } else if (bossData.pattern === "charge" || bossData.pattern === "breath") {
    // 龙/蠕虫类型
    for (let i = 0; i < 5; i++) {
      const segmentSize = size / 2 - i * 4
      const offsetX = Math.sin(Date.now() / 200 + i) * 5
      ctx.beginPath()
      ctx.arc(offsetX + i * 12 - 24, 0, segmentSize / 2, 0, Math.PI * 2)
      ctx.fill()
    }
    // 眼睛
    ctx.fillStyle = "#FF0000"
    ctx.beginPath()
    ctx.arc(-20, -8, 6, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = "#FFFF00"
    ctx.beginPath()
    ctx.arc(-20, -8, 3, 0, Math.PI * 2)
    ctx.fill()
  } else if (bossData.pattern === "slam") {
    // 巨人类型
    ctx.fillRect(-size / 3, -size / 2, size / 1.5, size)
    // 手臂
    const armSwing = Math.sin(Date.now() / 300) * 0.3
    ctx.save()
    ctx.rotate(armSwing)
    ctx.fillRect(-size / 2 - 10, -size / 4, 15, size / 2)
    ctx.restore()
    ctx.save()
    ctx.rotate(-armSwing)
    ctx.fillRect(size / 3 - 5, -size / 4, 15, size / 2)
    ctx.restore()
    // 眼睛
    ctx.fillStyle = "#FF0000"
    ctx.fillRect(-size / 6, -size / 3, 8, 8)
    ctx.fillRect(size / 12, -size / 3, 8, 8)
  } else {
    // 默认类型
    ctx.beginPath()
    ctx.arc(0, 0, size / 2, 0, Math.PI * 2)
    ctx.fill()
    // 眼睛
    ctx.fillStyle = "#FF0000"
    ctx.beginPath()
    ctx.arc(-size / 6, -size / 8, size / 8, 0, Math.PI * 2)
    ctx.arc(size / 6, -size / 8, size / 8, 0, Math.PI * 2)
    ctx.fill()
  }
  
  // Boss血条（大）
  ctx.fillStyle = "#333333"
  ctx.fillRect(-size, -size / 2 - 20, size * 2, 10)
  ctx.fillStyle = "#FF0000"
  ctx.fillRect(-size, -size / 2 - 20, size * 2 * (boss.hp / boss.maxHp), 10)
  ctx.strokeStyle = "#FFFFFF"
  ctx.lineWidth = 1
  ctx.strokeRect(-size, -size / 2 - 20, size * 2, 10)
  
  ctx.restore()
  
  // Boss名字
  ctx.fillStyle = "#FFFFFF"
  ctx.font = "bold 14px sans-serif"
  ctx.textAlign = "center"
  ctx.fillText(bossData.name, x + size / 2, y - 30)
}

export default function TerrariaGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameState, setGameState] = useState<GameState>("playing")
  const [world, setWorld] = useState<number[][]>([])
  const [player, setPlayer] = useState<Player | null>(null)
  const [monsters, setMonsters] = useState<Monster[]>([])
  const [boss, setBoss] = useState<Boss | null>(null)
  const [particles, setParticles] = useState<Particle[]>([])
  const [damageNumbers, setDamageNumbers] = useState<DamageNumber[]>([])
  const [camera, setCamera] = useState({ x: 0, y: 0 })
  const [keys, setKeys] = useState<Set<string>>(new Set())
  const [shopTab, setShopTab] = useState<"pickaxe" | "weapon" | "armor" | "consumable">("pickaxe")
  const [message, setMessage] = useState("")
  const gameLoopRef = useRef<number>()
  const lastTimeRef = useRef<number>(0)
  const monsterSpawnTimerRef = useRef<number>(0)

  // 计算升级所需经验
  const getExpForLevel = (level: number) => Math.floor(100 * Math.pow(1.5, level - 1))

  // 生成世界
  const generateWorld = useCallback(() => {
    const newWorld: number[][] = []
    
    for (let y = 0; y < WORLD_HEIGHT; y++) {
      const row: number[] = []
      for (let x = 0; x < WORLD_WIDTH; x++) {
        if (y === 0) {
          row.push(TILE_TYPES.AIR)
        } else if (y === 1) {
          row.push(Math.random() < 0.7 ? TILE_TYPES.GRASS : TILE_TYPES.DIRT)
        } else if (y === WORLD_HEIGHT - 1) {
          row.push(TILE_TYPES.BEDROCK)
        } else if (y < 5) {
          const rand = Math.random()
          if (rand < 0.3) row.push(TILE_TYPES.AIR)
          else if (rand < 0.005) row.push(TILE_TYPES.CHEST)
          else row.push(TILE_TYPES.DIRT)
        } else if (y < 15) {
          const rand = Math.random()
          if (rand < 0.05) row.push(TILE_TYPES.COPPER)
          else if (rand < 0.1) row.push(TILE_TYPES.AIR)
          else if (rand < 0.105) row.push(TILE_TYPES.CHEST)
          else row.push(TILE_TYPES.DIRT)
        } else if (y < 30) {
          const rand = Math.random()
          if (rand < 0.04) row.push(TILE_TYPES.IRON)
          else if (rand < 0.08) row.push(TILE_TYPES.COPPER)
          else if (rand < 0.12) row.push(TILE_TYPES.AIR)
          else if (rand < 0.125) row.push(TILE_TYPES.CHEST)
          else row.push(TILE_TYPES.STONE)
        } else if (y < 45) {
          const rand = Math.random()
          if (rand < 0.03) row.push(TILE_TYPES.SILVER)
          else if (rand < 0.07) row.push(TILE_TYPES.IRON)
          else if (rand < 0.1) row.push(TILE_TYPES.AIR)
          else if (rand < 0.105) row.push(TILE_TYPES.CHEST)
          else row.push(TILE_TYPES.STONE)
        } else if (y < 60) {
          const rand = Math.random()
          if (rand < 0.025) row.push(TILE_TYPES.GOLD)
          else if (rand < 0.06) row.push(TILE_TYPES.SILVER)
          else if (rand < 0.08) row.push(TILE_TYPES.AIR)
          else if (rand < 0.085) row.push(TILE_TYPES.CHEST)
          else row.push(TILE_TYPES.STONE)
        } else {
          const rand = Math.random()
          if (rand < 0.02) row.push(TILE_TYPES.DIAMOND)
          else if (rand < 0.05) row.push(TILE_TYPES.GOLD)
          else if (rand < 0.07) row.push(TILE_TYPES.AIR)
          else if (rand < 0.075) row.push(TILE_TYPES.CHEST)
          else row.push(TILE_TYPES.STONE)
        }
      }
      newWorld.push(row)
    }
    
    // 创建出生区域
    for (let y = 0; y < 3; y++) {
      for (let x = 48; x < 52; x++) {
        newWorld[y][x] = TILE_TYPES.AIR
      }
    }
    
    return newWorld
  }, [])

  // 初始化游戏
  const initGame = useCallback(() => {
    const newWorld = generateWorld()
    setWorld(newWorld)
    setPlayer({
      x: 50 * TILE_SIZE,
      y: 0,
      vx: 0,
      vy: 0,
      width: 24,
      height: 32,
      hp: 100,
      maxHp: 100,
      mana: 50,
      maxMana: 50,
      money: 0,
      exp: 0,
      level: 1,
      pickaxeLevel: 0,
      weaponLevel: 0,
      armorLevel: 0,
      inventory: {},
      isOnGround: false,
      facingRight: true,
      isAttacking: false,
      attackCooldown: 0,
      buffs: {},
      bossesDefeated: new Array(10).fill(false),
      skillCooldowns: [0, 0, 0, 0],
      heavyStrike: false,
      animationFrame: 0,
      walkCycle: 0,
    })
    setMonsters([])
    setBoss(null)
    setParticles([])
    setDamageNumbers([])
    setGameState("playing")
    setMessage("")
  }, [generateWorld])

  useEffect(() => {
    initGame()
  }, [initGame])

  // 添加粒子效果
  const addParticles = useCallback((x: number, y: number, color: string, count: number) => {
    const newParticles: Particle[] = []
    for (let i = 0; i < count; i++) {
      newParticles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8 - 2,
        life: 1,
        maxLife: 1,
        color,
        size: Math.random() * 4 + 2,
      })
    }
    setParticles(prev => [...prev, ...newParticles])
  }, [])

  // 添加伤害数字
  const addDamageNumber = useCallback((x: number, y: number, value: number, isCrit: boolean = false) => {
    setDamageNumbers(prev => [...prev, {
      x,
      y,
      value,
      life: 1,
      color: isCrit ? "#FF0000" : "#FFFFFF",
      isCrit,
    }])
  }, [])

  // 生成怪物
  const spawnMonster = useCallback((playerY: number) => {
    if (!player || monsters.length >= 8) return
    
    // 根据深度选择怪物类型
    const depth = Math.floor(playerY / TILE_SIZE)
    let availableTypes: number[] = []
    if (depth < 15) availableTypes = [0, 1]
    else if (depth < 30) availableTypes = [0, 1, 2]
    else if (depth < 45) availableTypes = [1, 2, 3]
    else if (depth < 60) availableTypes = [2, 3, 4]
    else availableTypes = [3, 4, 5]
    
    const type = availableTypes[Math.floor(Math.random() * availableTypes.length)]
    const monsterData = MONSTERS[type]
    
    const spawnX = player.x + (Math.random() > 0.5 ? 1 : -1) * (300 + Math.random() * 200)
    
    setMonsters(prev => [...prev, {
      x: spawnX,
      y: player.y,
      hp: monsterData.hp,
      maxHp: monsterData.hp,
      type,
      vx: 0,
      vy: 0,
      isActive: true,
      attackCooldown: 0,
      isOnGround: false,
      animationFrame: 0,
    }])
  }, [player, monsters.length])

  // 使用技能
  const useSkill = (index: number) => {
    if (!player) return
    
    const skill = SKILLS[index]
    if (player.skillCooldowns[index] > 0) {
      setMessage(`${skill.name}冷却中...`)
      setTimeout(() => setMessage(""), 1500)
      return
    }
    if (player.mana < skill.manaCost) {
      setMessage("法力不足！")
      setTimeout(() => setMessage(""), 1500)
      return
    }
    
    setPlayer(prev => {
      if (!prev) return null
      const newCooldowns = [...prev.skillCooldowns]
      newCooldowns[index] = skill.cooldown
      
      let update: Partial<Player> = {
        mana: prev.mana - skill.manaCost,
        skillCooldowns: newCooldowns,
      }
      
      switch (index) {
        case 0: // 重击
          update.heavyStrike = true
          break
        case 1: // 治愈
          update.hp = Math.min(prev.maxHp, prev.hp + 50)
          addParticles(prev.x + 12, prev.y + 16, "#44FF44", 10)
          break
        case 2: // 冲刺
          update.vx = prev.facingRight ? 25 : -25
          break
        case 3: // 护盾
          update.buffs = { ...prev.buffs, shield: 5 }
          break
      }
      
      return { ...prev, ...update }
    })
    
    setMessage(`使用了 ${skill.name}！`)
    setTimeout(() => setMessage(""), 1500)
  }

  // 打开宝箱
  const openChest = useCallback((tileX: number, tileY: number) => {
    if (!player) return
    
    const reward = CHEST_REWARDS[Math.floor(Math.random() * CHEST_REWARDS.length)]
    let rewardText = ""
    
    setPlayer(prev => {
      if (!prev) return null
      const update: Partial<Player> = {}
      
      if (reward.type === "money") {
        const amount = Math.floor(Math.random() * (reward.max! - reward.min!) + reward.min!)
        update.money = prev.money + amount
        rewardText = `获得 ${amount} 金币！`
      } else if (reward.type === "heal") {
        update.hp = Math.min(prev.maxHp, prev.hp + reward.amount!)
        rewardText = `恢复了 ${reward.amount} 生命！`
      } else if (reward.type === "exp") {
        const amount = Math.floor(Math.random() * (reward.max! - reward.min!) + reward.min!)
        update.exp = prev.exp + amount
        rewardText = `获得 ${amount} 经验！`
      }
      
      return { ...prev, ...update }
    })
    
    addParticles(tileX * TILE_SIZE + 16, tileY * TILE_SIZE + 16, "#FFD700", 15)
    setMessage(rewardText)
    setTimeout(() => setMessage(""), 2000)
  }, [player, addParticles])

  // 挖掘方块
  const mineTile = useCallback((tileX: number, tileY: number) => {
    if (!player || !world[tileY] || world[tileY][tileX] === undefined) return
    
    const tileType = world[tileY][tileX]
    if (tileType === TILE_TYPES.AIR || tileType === TILE_TYPES.BEDROCK) return
    
    // 宝箱特殊处理
    if (tileType === TILE_TYPES.CHEST) {
      openChest(tileX, tileY)
      const newWorld = [...world]
      newWorld[tileY] = [...newWorld[tileY]]
      newWorld[tileY][tileX] = TILE_TYPES.AIR
      setWorld(newWorld)
      return
    }
    
    const pickaxePower = PICKAXES[player.pickaxeLevel].power
    const hardness = TILE_HARDNESS[tileType] || 1
    
    if (pickaxePower >= hardness) {
      const newWorld = [...world]
      newWorld[tileY] = [...newWorld[tileY]]
      newWorld[tileY][tileX] = TILE_TYPES.AIR
      setWorld(newWorld)
      
      const value = TILE_VALUES[tileType] || 0
      const tileColors = TILE_COLORS[tileType]
      addParticles(tileX * TILE_SIZE + 16, tileY * TILE_SIZE + 16, tileColors.main, 6)
      
      setPlayer(prev => prev ? {
        ...prev,
        money: prev.money + value
      } : null)
    }
  }, [player, world, addParticles, openChest])

  // 生成Boss
  const spawnBoss = useCallback((depth: number) => {
    if (boss?.isActive || !player) return
    
    let bossIndex = -1
    for (let i = BOSSES.length - 1; i >= 0; i--) {
      if (depth >= BOSSES[i].minDepth && !player.bossesDefeated[i]) {
        bossIndex = i
        break
      }
    }
    
    if (bossIndex === -1) return
    
    const bossData = BOSSES[bossIndex]
    setBoss({
      x: player.x + (player.facingRight ? 250 : -250),
      y: player.y,
      hp: bossData.hp,
      maxHp: bossData.hp,
      type: bossIndex,
      vx: 0,
      vy: 0,
      isActive: true,
      attackCooldown: 0,
      isOnGround: false,
      phase: 1,
      patternTimer: 0,
      animationFrame: 0,
    })
    
    // 清除小怪
    setMonsters([])
    
    setMessage(`${bossData.name} 出现了！`)
    setTimeout(() => setMessage(""), 3000)
  }, [boss, player])

  // 玩家主动召唤Boss
  const summonBoss = useCallback(() => {
    if (boss?.isActive || !player) {
      if (boss?.isActive) {
        setMessage("已有Boss存在！")
        setTimeout(() => setMessage(""), 2000)
      }
      return
    }
    const depth = Math.floor(player.y / TILE_SIZE)
    spawnBoss(depth)
  }, [boss, player, spawnBoss])

  // 键盘事件
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeys(prev => new Set(prev).add(e.key.toLowerCase()))
      
      if (e.key === "e" || e.key === "E") {
        if (gameState === "playing") {
          setGameState("shop")
        } else if (gameState === "shop" || gameState === "skills") {
          setGameState("playing")
        }
      }
      
      if (e.key === "q" || e.key === "Q") {
        if (gameState === "playing") {
          setGameState("skills")
        } else if (gameState === "skills") {
          setGameState("playing")
        }
      }
      
      if ((e.key === "r" || e.key === "R") && player && gameState === "playing") {
        setPlayer(prev => prev ? { ...prev, isAttacking: true } : null)
      }
      
      // B键召唤Boss
      if ((e.key === "b" || e.key === "B") && player && gameState === "playing") {
        summonBoss()
      }
      
      // 技能快捷键 1-4
      if (["1", "2", "3", "4"].includes(e.key) && player && gameState === "playing") {
        const skillIndex = parseInt(e.key) - 1
        useSkill(skillIndex)
      }
    }
    
    const handleKeyUp = (e: KeyboardEvent) => {
      setKeys(prev => {
        const next = new Set(prev)
        next.delete(e.key.toLowerCase())
        return next
      })
    }
    
    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)
    
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [gameState, player, summonBoss])

  // 鼠标点击挖掘
  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState !== "playing" || !player) return
    
    const canvas = canvasRef.current
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    const clickX = e.clientX - rect.left + camera.x
    const clickY = e.clientY - rect.top + camera.y
    
    const tileX = Math.floor(clickX / TILE_SIZE)
    const tileY = Math.floor(clickY / TILE_SIZE)
    
    const playerCenterX = player.x + player.width / 2
    const playerCenterY = player.y + player.height / 2
    const tileCenterX = tileX * TILE_SIZE + TILE_SIZE / 2
    const tileCenterY = tileY * TILE_SIZE + TILE_SIZE / 2
    
    const distance = Math.sqrt(
      Math.pow(playerCenterX - tileCenterX, 2) + 
      Math.pow(playerCenterY - tileCenterY, 2)
    )
    
    if (distance < TILE_SIZE * 4) {
      mineTile(tileX, tileY)
    }
  }, [gameState, player, camera, mineTile])

  // 游戏主循环
  useEffect(() => {
    if (gameState !== "playing" || !player) return
    
    const gameLoop = (timestamp: number) => {
      const deltaTime = Math.min((timestamp - lastTimeRef.current) / 1000, 0.1)
      lastTimeRef.current = timestamp
      
      // 怪物生成计时器
      monsterSpawnTimerRef.current += deltaTime
      if (monsterSpawnTimerRef.current > 3 && !boss?.isActive) {
        monsterSpawnTimerRef.current = 0
        if (Math.random() < 0.3) {
          spawnMonster(player.y)
        }
      }
      
      // 更新粒子
      setParticles(prev => prev
        .map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.2,
          life: p.life - deltaTime * 2,
        }))
        .filter(p => p.life > 0)
      )
      
      // 更新伤害数字
      setDamageNumbers(prev => prev
        .map(d => ({
          ...d,
          y: d.y - 30 * deltaTime,
          life: d.life - deltaTime,
        }))
        .filter(d => d.life > 0)
      )
      
      setPlayer(prev => {
        if (!prev) return null
        
        let newPlayer = { ...prev }
        
        // 更新动画
        newPlayer.animationFrame += deltaTime * 10
        if (Math.abs(newPlayer.vx) > 0.1) {
          newPlayer.walkCycle += Math.abs(newPlayer.vx) * deltaTime * 10
        }
        
        // 更新Buff时间
        const newBuffs = { ...newPlayer.buffs }
        if (newBuffs.strength && newBuffs.strength > 0) newBuffs.strength -= deltaTime
        if (newBuffs.defense && newBuffs.defense > 0) newBuffs.defense -= deltaTime
        if (newBuffs.speed && newBuffs.speed > 0) newBuffs.speed -= deltaTime
        if (newBuffs.shield && newBuffs.shield > 0) newBuffs.shield -= deltaTime
        newPlayer.buffs = newBuffs
        
        // 更新技能冷却
        newPlayer.skillCooldowns = newPlayer.skillCooldowns.map(cd => Math.max(0, cd - deltaTime))
        
        // 恢复法力
        newPlayer.mana = Math.min(newPlayer.maxMana, newPlayer.mana + deltaTime * 2)
        
        // 检查升级
        const expNeeded = getExpForLevel(newPlayer.level)
        if (newPlayer.exp >= expNeeded) {
          newPlayer.exp -= expNeeded
          newPlayer.level += 1
          newPlayer.maxHp += 20
          newPlayer.hp = newPlayer.maxHp
          newPlayer.maxMana += 10
          newPlayer.mana = newPlayer.maxMana
          setMessage(`升级了！当前等级: ${newPlayer.level}`)
          setTimeout(() => setMessage(""), 2000)
        }
        
        // 移动速度
        const speedMultiplier = newBuffs.speed && newBuffs.speed > 0 ? 1.5 : 1
        
        // 水平移动
        if (keys.has("a") || keys.has("arrowleft")) {
          newPlayer.vx = -MOVE_SPEED * speedMultiplier
          newPlayer.facingRight = false
        } else if (keys.has("d") || keys.has("arrowright")) {
          newPlayer.vx = MOVE_SPEED * speedMultiplier
          newPlayer.facingRight = true
        } else {
          newPlayer.vx *= 0.8
        }
        
        // 跳跃
        if ((keys.has("w") || keys.has("arrowup")) && newPlayer.isOnGround) {
          newPlayer.vy = JUMP_FORCE
          newPlayer.isOnGround = false
        }
        
        // 重力
        newPlayer.vy += GRAVITY
        
        // 更新位置
        let newX = newPlayer.x + newPlayer.vx
        let newY = newPlayer.y + newPlayer.vy
        
        // 碰撞检测
        const checkCollision = (x: number, y: number) => {
          const left = Math.floor(x / TILE_SIZE)
          const right = Math.floor((x + newPlayer.width - 1) / TILE_SIZE)
          const top = Math.floor(y / TILE_SIZE)
          const bottom = Math.floor((y + newPlayer.height - 1) / TILE_SIZE)
          
          for (let ty = top; ty <= bottom; ty++) {
            for (let tx = left; tx <= right; tx++) {
              if (world[ty] && world[ty][tx] && world[ty][tx] !== TILE_TYPES.AIR) {
                return true
              }
            }
          }
          return false
        }
        
        // 水平碰撞
        if (checkCollision(newX, newPlayer.y)) {
          newX = newPlayer.x
          newPlayer.vx = 0
        }
        
        // 垂直碰撞
        newPlayer.isOnGround = false
        if (checkCollision(newX, newY)) {
          if (newPlayer.vy > 0) {
            newPlayer.isOnGround = true
            newY = Math.floor(newY / TILE_SIZE) * TILE_SIZE
          }
          newY = newPlayer.y
          newPlayer.vy = 0
        }
        
        // 世界边界
        newX = Math.max(0, Math.min(newX, WORLD_WIDTH * TILE_SIZE - newPlayer.width))
        newY = Math.max(0, Math.min(newY, WORLD_HEIGHT * TILE_SIZE - newPlayer.height))
        
        newPlayer.x = newX
        newPlayer.y = newY
        
        // 攻击冷却
        if (newPlayer.attackCooldown > 0) {
          newPlayer.attackCooldown -= deltaTime
        }
        
        return newPlayer
      })
      
      // 更新怪物
      setMonsters(prevMonsters => {
        return prevMonsters.map(monster => {
          if (!monster.isActive || !player) return monster
          
          const monsterData = MONSTERS[monster.type]
          let newMonster = { ...monster }
          
          // 怪物AI - 追踪玩家
          const dx = player.x - newMonster.x
          const distance = Math.abs(dx)
          
          if (distance < 400) {
            newMonster.vx = dx > 0 ? 2 : -2
            newMonster.x += newMonster.vx
          }
          
          // 重力与方块碰撞 - 确保怪物站在方块上
          newMonster.vy += 0.5
          newMonster.y += newMonster.vy
          
          const mSize = monsterData.size
          const mLeft = Math.floor(newMonster.x / TILE_SIZE)
          const mRight = Math.floor((newMonster.x + mSize - 1) / TILE_SIZE)
          const mBottom = Math.floor((newMonster.y + mSize) / TILE_SIZE)
          
          newMonster.isOnGround = false
          for (let tx = mLeft; tx <= mRight; tx++) {
            if (world[mBottom] && world[mBottom][tx] && world[mBottom][tx] !== TILE_TYPES.AIR) {
              newMonster.y = mBottom * TILE_SIZE - mSize
              newMonster.vy = 0
              newMonster.isOnGround = true
              break
            }
          }
          
          // 边界限制
          newMonster.x = Math.max(0, Math.min(newMonster.x, WORLD_WIDTH * TILE_SIZE - mSize))
          
          // 怪物攻击（3格范围内）
          if (distance < 96 && newMonster.attackCooldown <= 0) {
            if (!player.buffs.shield || player.buffs.shield <= 0) {
              const playerDefense = ARMORS[player.armorLevel].defense + 
                (player.buffs.defense && player.buffs.defense > 0 ? 20 : 0)
              const damage = Math.max(1, monsterData.damage - playerDefense)
              
              setPlayer(prev => {
                if (!prev) return null
                const newHp = prev.hp - damage
                if (newHp <= 0) {
                  setGameState("dead")
                  return { ...prev, hp: 0 }
                }
                return { ...prev, hp: newHp }
              })
              
              addDamageNumber(player.x + 12, player.y, damage)
            }
            newMonster.attackCooldown = 1
          }
          
          if (newMonster.attackCooldown > 0) {
            newMonster.attackCooldown -= deltaTime
          }
          
          // 玩家攻击怪物
          if (player.isAttacking && player.attackCooldown <= 0 && distance < 60) {
            const weapon = WEAPONS[player.weaponLevel]
            const strengthBonus = player.buffs.strength && player.buffs.strength > 0 ? 1.5 : 1
            const heavyBonus = player.heavyStrike ? 3 : 1
            const isCrit = Math.random() < 0.1
            const critBonus = isCrit ? 2 : 1
            let damage = Math.max(1, (weapon.damage * strengthBonus * heavyBonus * critBonus) - monsterData.defense)
            damage = Math.floor(damage)
            
            newMonster.hp -= damage
            addParticles(newMonster.x + 12, newMonster.y + 12, "#FF4444", 5)
            addDamageNumber(newMonster.x + 12, newMonster.y, damage, isCrit)
            
            if (player.heavyStrike) {
              setPlayer(prev => prev ? { ...prev, heavyStrike: false } : null)
            }
            
            if (newMonster.hp <= 0) {
              setPlayer(prev => prev ? {
                ...prev,
                money: prev.money + monsterData.money,
                exp: prev.exp + monsterData.exp,
                attackCooldown: 0.3 / weapon.attackSpeed,
                isAttacking: false,
              } : null)
              return { ...newMonster, isActive: false }
            }
          }
          
          return newMonster
        }).filter(m => m.isActive)
      })
      
      // 更新Boss
      setBoss(prevBoss => {
        if (!prevBoss?.isActive || !player) return prevBoss
        
        const bossData = BOSSES[prevBoss.type]
        let newBoss = { ...prevBoss }
        
        // Boss AI
        const dx = player.x - newBoss.x
        const distance = Math.abs(dx)
        
        newBoss.patternTimer += deltaTime
        
        // 不同攻击模式
        switch (bossData.pattern) {
          case "bounce":
            newBoss.vx = dx > 0 ? 3 : -3
            if (newBoss.patternTimer > 2) {
              newBoss.vy = -15
              newBoss.patternTimer = 0
            }
            break
          case "charge":
            if (newBoss.patternTimer > 3) {
              newBoss.vx = dx > 0 ? 15 : -15
              if (newBoss.patternTimer > 3.5) newBoss.patternTimer = 0
            } else {
              newBoss.vx = dx > 0 ? 1 : -1
            }
            break
          case "dash":
            newBoss.vx = dx > 0 ? 4 : -4
            if (distance < 100 && newBoss.patternTimer > 1) {
              newBoss.vx = dx > 0 ? 20 : -20
              newBoss.patternTimer = 0
            }
            break
          default:
            newBoss.vx = dx > 0 ? 2.5 : -2.5
        }
        
        newBoss.x += newBoss.vx
        
        // 重力与方块碰撞 - 确保Boss站在方块上
        newBoss.vy += 0.5
        newBoss.y += newBoss.vy
        
        const bSize = bossData.size
        const bLeft = Math.floor(newBoss.x / TILE_SIZE)
        const bRight = Math.floor((newBoss.x + bSize - 1) / TILE_SIZE)
        const bBottom = Math.floor((newBoss.y + bSize) / TILE_SIZE)
        
        newBoss.isOnGround = false
        for (let tx = bLeft; tx <= bRight; tx++) {
          if (world[bBottom] && world[bBottom][tx] && world[bBottom][tx] !== TILE_TYPES.AIR) {
            newBoss.y = bBottom * TILE_SIZE - bSize
            newBoss.vy = 0
            newBoss.isOnGround = true
            break
          }
        }
        
        // 边界限制
        newBoss.x = Math.max(0, Math.min(newBoss.x, WORLD_WIDTH * TILE_SIZE - bSize))
        
        // Boss攻击（3格范围内）
        if (distance < 96 && newBoss.attackCooldown <= 0) {
          if (!player.buffs.shield || player.buffs.shield <= 0) {
            const playerDefense = ARMORS[player.armorLevel].defense + 
              (player.buffs.defense && player.buffs.defense > 0 ? 20 : 0)
            const damage = Math.max(1, bossData.damage - playerDefense)
            
            setPlayer(prev => {
              if (!prev) return null
              const newHp = prev.hp - damage
              if (newHp <= 0) {
                setGameState("dead")
                return { ...prev, hp: 0 }
              }
              return { ...prev, hp: newHp }
            })
            
            addDamageNumber(player.x + 12, player.y, damage)
          }
          newBoss.attackCooldown = 1.5
        }
        
        if (newBoss.attackCooldown > 0) {
          newBoss.attackCooldown -= deltaTime
        }
        
        // 玩家攻击Boss
        if (player.isAttacking && player.attackCooldown <= 0) {
          const attackRange = 70
          if (distance < attackRange) {
            const weapon = WEAPONS[player.weaponLevel]
            const strengthBonus = player.buffs.strength && player.buffs.strength > 0 ? 1.5 : 1
            const heavyBonus = player.heavyStrike ? 3 : 1
            const isCrit = Math.random() < 0.1
            const critBonus = isCrit ? 2 : 1
            let damage = Math.max(1, (weapon.damage * strengthBonus * heavyBonus * critBonus) - bossData.defense)
            damage = Math.floor(damage)
            
            newBoss.hp -= damage
            addParticles(newBoss.x + bossData.size / 2, newBoss.y + bossData.size / 2, bossData.color, 8)
            addDamageNumber(newBoss.x + bossData.size / 2, newBoss.y, damage, isCrit)
            
            if (player.heavyStrike) {
              setPlayer(prev => prev ? { ...prev, heavyStrike: false } : null)
            }
            
            if (newBoss.hp <= 0) {
              setPlayer(prev => prev ? {
                ...prev,
                money: prev.money + bossData.reward,
                exp: prev.exp + bossData.reward / 10,
                bossesDefeated: prev.bossesDefeated.map((d, i) => i === prevBoss.type ? true : d),
                attackCooldown: 0.5 / weapon.attackSpeed,
                isAttacking: false,
              } : null)
              
              setMessage(`击败了 ${bossData.name}！获得 ${bossData.reward} 金币！`)
              setTimeout(() => setMessage(""), 3000)
              
              const allDefeated = player.bossesDefeated.every((d, i) => i === prevBoss.type || d)
              if (allDefeated) {
                setGameState("victory")
              }
              
              return null
            }
          }
          
          setPlayer(prev => prev ? {
            ...prev,
            attackCooldown: 0.5 / WEAPONS[prev.weaponLevel].attackSpeed,
            isAttacking: false,
          } : null)
        }
        
        return newBoss
      })
      
      // 更新相机
      setCamera({
        x: Math.max(0, Math.min(player.x - 400, WORLD_WIDTH * TILE_SIZE - 800)),
        y: Math.max(0, Math.min(player.y - 250, WORLD_HEIGHT * TILE_SIZE - 500)),
      })
      
      gameLoopRef.current = requestAnimationFrame(gameLoop)
    }
    
    gameLoopRef.current = requestAnimationFrame(gameLoop)
    
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current)
      }
    }
  }, [gameState, player, keys, world, boss, monsters, spawnMonster, addParticles, addDamageNumber])

  // 渲染游戏
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !player) return
    
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    
    // 天空渐变背景
    const skyGradient = ctx.createLinearGradient(0, 0, 0, 500)
    skyGradient.addColorStop(0, "#87CEEB")
    skyGradient.addColorStop(0.3, "#B0E0E6")
    skyGradient.addColorStop(1, "#4A3728")
    ctx.fillStyle = skyGradient
    ctx.fillRect(0, 0, 800, 500)
    
    // 计算可见范围
    const startX = Math.floor(camera.x / TILE_SIZE)
    const endX = Math.min(startX + 26, WORLD_WIDTH)
    const startY = Math.floor(camera.y / TILE_SIZE)
    const endY = Math.min(startY + 17, WORLD_HEIGHT)
    
    // 绘制方块
    for (let y = startY; y < endY; y++) {
      for (let x = startX; x < endX; x++) {
        if (!world[y]) continue
        const tile = world[y][x]
        if (tile === TILE_TYPES.AIR) continue
        
        const screenX = x * TILE_SIZE - camera.x
        const screenY = y * TILE_SIZE - camera.y
        const colors = TILE_COLORS[tile]
        
        // 主色
        ctx.fillStyle = colors.main
        ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE)
        
        // 高光
        ctx.fillStyle = colors.highlight
        ctx.fillRect(screenX, screenY, TILE_SIZE, 4)
        ctx.fillRect(screenX, screenY, 4, TILE_SIZE)
        
        // 阴影
        ctx.fillStyle = colors.shadow
        ctx.fillRect(screenX, screenY + TILE_SIZE - 4, TILE_SIZE, 4)
        ctx.fillRect(screenX + TILE_SIZE - 4, screenY, 4, TILE_SIZE)
        
        // 矿石闪光效果
        if (tile >= TILE_TYPES.COPPER && tile <= TILE_TYPES.DIAMOND) {
          ctx.fillStyle = "rgba(255,255,255,0.4)"
          const sparkleOffset = Math.sin(Date.now() / 500 + x + y) * 2
          ctx.beginPath()
          ctx.arc(screenX + 10 + sparkleOffset, screenY + 10, 3, 0, Math.PI * 2)
          ctx.fill()
          ctx.beginPath()
          ctx.arc(screenX + 22, screenY + 20 + sparkleOffset, 2, 0, Math.PI * 2)
          ctx.fill()
        }
        
        // 宝箱特殊绘制
        if (tile === TILE_TYPES.CHEST) {
          ctx.fillStyle = "#FFD700"
          ctx.fillRect(screenX + 4, screenY + 12, TILE_SIZE - 8, 4)
          ctx.fillRect(screenX + 12, screenY + 8, 8, 12)
        }
      }
    }
    
    // 绘制怪物
    monsters.forEach(monster => {
      if (monster.isActive) {
        drawMonster(ctx, monster, camera)
      }
    })
    
    // 绘制Boss
    if (boss?.isActive) {
      drawBoss(ctx, boss, camera)
    }
    
    // 绘制玩家
    const playerScreenX = player.x - camera.x
    const playerScreenY = player.y - camera.y
    const armorColor = ARMORS[player.armorLevel].color
    const weaponColor = WEAPONS[player.weaponLevel].color
    const weaponLength = WEAPONS[player.weaponLevel].length
    
    drawPlayer(ctx, playerScreenX, playerScreenY, player, armorColor, weaponColor, weaponLength)
    
    // 绘制粒子
    particles.forEach(p => {
      ctx.globalAlpha = p.life / p.maxLife
      ctx.fillStyle = p.color
      ctx.fillRect(p.x - camera.x, p.y - camera.y, p.size, p.size)
    })
    ctx.globalAlpha = 1
    
    // 绘制伤害数字
    damageNumbers.forEach(d => {
      ctx.globalAlpha = d.life
      ctx.fillStyle = d.color
      ctx.font = d.isCrit ? "bold 18px sans-serif" : "bold 14px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText(`${d.isCrit ? "暴击! " : ""}${d.value}`, d.x - camera.x, d.y - camera.y)
    })
    ctx.globalAlpha = 1
    
    // HUD
    ctx.fillStyle = "rgba(0,0,0,0.8)"
    ctx.fillRect(10, 10, 220, 130)
    ctx.strokeStyle = "#FFD700"
    ctx.lineWidth = 2
    ctx.strokeRect(10, 10, 220, 130)
    
    ctx.fillStyle = "#fff"
    ctx.font = "bold 14px sans-serif"
    ctx.textAlign = "left"
    
    // 生命条
    ctx.fillText(`HP`, 20, 30)
    ctx.fillStyle = "#333"
    ctx.fillRect(50, 18, 150, 16)
    ctx.fillStyle = "#FF4444"
    ctx.fillRect(50, 18, 150 * (player.hp / player.maxHp), 16)
    ctx.fillStyle = "#fff"
    ctx.font = "12px sans-serif"
    ctx.fillText(`${player.hp}/${player.maxHp}`, 100, 31)
    
    // 法力条
    ctx.font = "bold 14px sans-serif"
    ctx.fillText(`MP`, 20, 50)
    ctx.fillStyle = "#333"
    ctx.fillRect(50, 38, 150, 16)
    ctx.fillStyle = "#4488FF"
    ctx.fillRect(50, 38, 150 * (player.mana / player.maxMana), 16)
    ctx.fillStyle = "#fff"
    ctx.font = "12px sans-serif"
    ctx.fillText(`${Math.floor(player.mana)}/${player.maxMana}`, 100, 51)
    
    // 经验条
    const expNeeded = getExpForLevel(player.level)
    ctx.font = "bold 14px sans-serif"
    ctx.fillText(`Lv.${player.level}`, 20, 70)
    ctx.fillStyle = "#333"
    ctx.fillRect(70, 58, 130, 12)
    ctx.fillStyle = "#44FF44"
    ctx.fillRect(70, 58, 130 * (player.exp / expNeeded), 12)
    
    ctx.fillStyle = "#FFD700"
    ctx.fillText(`金币: ${player.money}`, 20, 95)
    ctx.fillStyle = "#88DDFF"
    ctx.fillText(`深度: ${Math.floor(player.y / TILE_SIZE)}`, 20, 115)
    ctx.fillStyle = "#FF8888"
    ctx.fillText(`Boss: ${player.bossesDefeated.filter(Boolean).length}/10`, 120, 115)
    
    // 装备信息
    ctx.fillStyle = "rgba(0,0,0,0.8)"
    ctx.fillRect(570, 10, 220, 80)
    ctx.strokeStyle = "#FFD700"
    ctx.strokeRect(570, 10, 220, 80)
    ctx.fillStyle = "#fff"
    ctx.font = "12px sans-serif"
    ctx.textAlign = "right"
    ctx.fillText(`${PICKAXES[player.pickaxeLevel].name}`, 780, 30)
    ctx.fillText(`${WEAPONS[player.weaponLevel].name} (伤害:${WEAPONS[player.weaponLevel].damage})`, 780, 50)
    ctx.fillText(`${ARMORS[player.armorLevel].name} (防御:${ARMORS[player.armorLevel].defense})`, 780, 70)
    
    // 技能栏
    ctx.fillStyle = "rgba(0,0,0,0.8)"
    ctx.fillRect(250, 450, 300, 45)
    ctx.strokeStyle = "#4488FF"
    ctx.strokeRect(250, 450, 300, 45)
    
    SKILLS.forEach((skill, i) => {
      const skillX = 260 + i * 72
      const onCooldown = player.skillCooldowns[i] > 0
      
      ctx.fillStyle = onCooldown ? "#333" : "#4488FF"
      ctx.fillRect(skillX, 458, 60, 30)
      ctx.strokeStyle = "#fff"
      ctx.strokeRect(skillX, 458, 60, 30)
      
      ctx.fillStyle = onCooldown ? "#888" : "#fff"
      ctx.font = "10px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText(`${i + 1}: ${skill.name}`, skillX + 30, 477)
      
      if (onCooldown) {
        ctx.fillStyle = "#FF4444"
        ctx.fillText(`${Math.ceil(player.skillCooldowns[i])}s`, skillX + 30, 488)
      }
    })
    
    // 消息
    if (message) {
      ctx.fillStyle = "rgba(0,0,0,0.9)"
      ctx.fillRect(200, 180, 400, 60)
      ctx.strokeStyle = "#FFD700"
      ctx.lineWidth = 3
      ctx.strokeRect(200, 180, 400, 60)
      ctx.fillStyle = "#FFD700"
      ctx.font = "bold 20px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText(message, 400, 218)
    }
    
    // 操作提示
    ctx.fillStyle = "rgba(0,0,0,0.6)"
    ctx.fillRect(10, 455, 230, 40)
    ctx.fillStyle = "#fff"
    ctx.font = "11px sans-serif"
    ctx.textAlign = "left"
    ctx.fillText("WASD移动 | 点击挖掘 | R攻击", 20, 472)
    ctx.fillText("E商店 | Q技能 | B召唤Boss | 1-4技能", 20, 488)
    
  }, [player, world, camera, boss, monsters, particles, damageNumbers, message])

  // 购买物品
  const buyItem = (type: "pickaxe" | "weapon" | "armor", level: number) => {
    if (!player) return
    
    let items: { price: number }[]
    let currentLevel: number
    
    switch (type) {
      case "pickaxe":
        items = PICKAXES
        currentLevel = player.pickaxeLevel
        break
      case "weapon":
        items = WEAPONS
        currentLevel = player.weaponLevel
        break
      case "armor":
        items = ARMORS
        currentLevel = player.armorLevel
        break
    }
    
    if (level <= currentLevel) {
      setMessage("你已经拥有这件装备了！")
      setTimeout(() => setMessage(""), 2000)
      return
    }
    
    if (level !== currentLevel + 1) {
      setMessage("请按顺序购买装备！")
      setTimeout(() => setMessage(""), 2000)
      return
    }
    
    const price = items[level].price
    if (player.money < price) {
      setMessage("金币不足！")
      setTimeout(() => setMessage(""), 2000)
      return
    }
    
    setPlayer(prev => {
      if (!prev) return null
      const update: Partial<Player> = { money: prev.money - price }
      if (type === "pickaxe") update.pickaxeLevel = level
      if (type === "weapon") update.weaponLevel = level
      if (type === "armor") update.armorLevel = level
      return { ...prev, ...update }
    })
    
    setMessage("购买成功！")
    setTimeout(() => setMessage(""), 2000)
  }

  // 使用消耗品
  const useConsumable = (index: number) => {
    if (!player) return
    
    const item = CONSUMABLES[index]
    if (player.money < item.price) {
      setMessage("金币不足！")
      setTimeout(() => setMessage(""), 2000)
      return
    }
    
    setPlayer(prev => {
      if (!prev) return null
      const update: Partial<Player> = { money: prev.money - item.price }
      
      if (item.heal) {
        update.hp = Math.min(prev.maxHp, prev.hp + item.heal)
      }
      
      if (item.buff && item.duration) {
        update.buffs = { ...prev.buffs, [item.buff]: item.duration }
      }
      
      return { ...prev, ...update }
    })
    
    setMessage(`使用了 ${item.name}！`)
    setTimeout(() => setMessage(""), 2000)
  }

  // 渲染商店UI
  const renderShop = () => (
    <div className="absolute inset-0 bg-background/95 flex flex-col p-6 overflow-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-foreground">商店</h2>
        <div className="flex items-center gap-4">
          <span className="text-lg text-primary font-semibold">金币: {player?.money || 0}</span>
          <button 
            onClick={() => setGameState("playing")}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
          >
            关闭 (E)
          </button>
        </div>
      </div>
      
      <div className="flex gap-2 mb-4">
        {(["pickaxe", "weapon", "armor", "consumable"] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setShopTab(tab)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              shopTab === tab 
                ? "bg-primary text-primary-foreground" 
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {tab === "pickaxe" ? "矿镐" : tab === "weapon" ? "武器" : tab === "armor" ? "防具" : "消耗品"}
          </button>
        ))}
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {shopTab === "pickaxe" && PICKAXES.map((item, i) => (
          <div key={i} className={`p-4 rounded-lg border ${
            player?.pickaxeLevel === i ? "border-primary bg-primary/10" : 
            player?.pickaxeLevel && player.pickaxeLevel > i ? "border-muted bg-muted/50 opacity-50" : "border-border bg-card"
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded" style={{ backgroundColor: item.color }} />
              <h3 className="font-semibold text-foreground">{item.name}</h3>
            </div>
            <p className="text-sm text-muted-foreground">挖掘力: {item.power}</p>
            <p className="text-sm text-primary">{item.price > 0 ? `${item.price} 金币` : "初始装备"}</p>
            {player && player.pickaxeLevel < i && (
              <button 
                onClick={() => buyItem("pickaxe", i)}
                disabled={i !== player.pickaxeLevel + 1}
                className="mt-2 w-full px-3 py-1 bg-primary text-primary-foreground rounded text-sm disabled:opacity-50"
              >
                {i === player.pickaxeLevel + 1 ? "购买" : "需先购买前一级"}
              </button>
            )}
            {player?.pickaxeLevel === i && <span className="text-sm text-primary">当前装备</span>}
          </div>
        ))}
        
        {shopTab === "weapon" && WEAPONS.map((item, i) => (
          <div key={i} className={`p-4 rounded-lg border ${
            player?.weaponLevel === i ? "border-primary bg-primary/10" : 
            player?.weaponLevel && player.weaponLevel > i ? "border-muted bg-muted/50 opacity-50" : "border-border bg-card"
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded" style={{ backgroundColor: item.color }} />
              <h3 className="font-semibold text-foreground">{item.name}</h3>
            </div>
            <p className="text-sm text-muted-foreground">伤害: {item.damage} | 攻速: {item.attackSpeed}x</p>
            <p className="text-sm text-primary">{item.price > 0 ? `${item.price} 金币` : "初始装备"}</p>
            {player && player.weaponLevel < i && (
              <button 
                onClick={() => buyItem("weapon", i)}
                disabled={i !== player.weaponLevel + 1}
                className="mt-2 w-full px-3 py-1 bg-primary text-primary-foreground rounded text-sm disabled:opacity-50"
              >
                {i === player.weaponLevel + 1 ? "购买" : "需先购买前一级"}
              </button>
            )}
            {player?.weaponLevel === i && <span className="text-sm text-primary">当前装备</span>}
          </div>
        ))}
        
        {shopTab === "armor" && ARMORS.map((item, i) => (
          <div key={i} className={`p-4 rounded-lg border ${
            player?.armorLevel === i ? "border-primary bg-primary/10" : 
            player?.armorLevel && player.armorLevel > i ? "border-muted bg-muted/50 opacity-50" : "border-border bg-card"
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded" style={{ backgroundColor: item.color }} />
              <h3 className="font-semibold text-foreground">{item.name}</h3>
            </div>
            <p className="text-sm text-muted-foreground">防御: {item.defense}</p>
            <p className="text-sm text-primary">{item.price > 0 ? `${item.price} 金币` : "初始装备"}</p>
            {player && player.armorLevel < i && (
              <button 
                onClick={() => buyItem("armor", i)}
                disabled={i !== player.armorLevel + 1}
                className="mt-2 w-full px-3 py-1 bg-primary text-primary-foreground rounded text-sm disabled:opacity-50"
              >
                {i === player.armorLevel + 1 ? "购买" : "需先购买前一级"}
              </button>
            )}
            {player?.armorLevel === i && <span className="text-sm text-primary">当前装备</span>}
          </div>
        ))}
        
        {shopTab === "consumable" && CONSUMABLES.map((item, i) => (
          <div key={i} className="p-4 rounded-lg border border-border bg-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded" style={{ backgroundColor: item.color }} />
              <h3 className="font-semibold text-foreground">{item.name}</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              {item.heal ? `恢复 ${item.heal} 生命` : `${item.buff} +30秒`}
            </p>
            <p className="text-sm text-primary">{item.price} 金币</p>
            <button 
              onClick={() => useConsumable(i)}
              className="mt-2 w-full px-3 py-1 bg-primary text-primary-foreground rounded text-sm"
            >
              购买并使用
            </button>
          </div>
        ))}
      </div>
    </div>
  )

  // 渲染技能界面
  const renderSkills = () => (
    <div className="absolute inset-0 bg-background/95 flex flex-col p-6 overflow-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-foreground">技能</h2>
        <button 
          onClick={() => setGameState("playing")}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
        >
          关闭 (Q)
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {SKILLS.map((skill, i) => (
          <div key={i} className="p-4 rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-foreground">{skill.name}</h3>
              <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">按键: {i + 1}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{skill.description}</p>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>冷却: {skill.cooldown}秒</span>
              <span>消耗: {skill.manaCost} 法力</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 rounded-lg border border-border bg-card">
        <h3 className="font-semibold text-foreground mb-2">怪物图鉴</h3>
        <div className="grid grid-cols-3 gap-2">
          {MONSTERS.map((monster, i) => (
            <div key={i} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: monster.color }} />
              <span className="text-sm text-foreground">{monster.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // 渲染死亡/胜利界面
  const renderEndScreen = () => (
    <div className="absolute inset-0 bg-background/95 flex flex-col items-center justify-center">
      <h2 className={`text-4xl font-bold mb-4 ${gameState === "victory" ? "text-primary" : "text-destructive"}`}>
        {gameState === "victory" ? "恭喜通关！" : "你死了..."}
      </h2>
      <p className="text-muted-foreground mb-2">
        {gameState === "victory" 
          ? `你成功击败了所有10个Boss！` 
          : `你击败了 ${player?.bossesDefeated.filter(Boolean).length || 0}/10 个Boss`
        }
      </p>
      <p className="text-muted-foreground mb-8">
        最终等级: {player?.level || 1} | 最终金币: {player?.money || 0}
      </p>
      <button
        onClick={initGame}
        className="px-8 py-3 bg-primary text-primary-foreground rounded-lg text-lg hover:opacity-90"
      >
        重新开始
      </button>
    </div>
  )

  return (
    <div className="relative w-full max-w-[800px] mx-auto">
      <canvas
        ref={canvasRef}
        width={800}
        height={500}
        onClick={handleCanvasClick}
        className="border-4 border-border rounded-lg cursor-crosshair bg-background"
      />
      {gameState === "shop" && renderShop()}
      {gameState === "skills" && renderSkills()}
      {(gameState === "dead" || gameState === "victory") && renderEndScreen()}
    </div>
  )
}
