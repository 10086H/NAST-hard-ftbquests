# =====================================================================
# /function nast:boat_ride_die
#
# 作用：在执行者所在位置生成一艘橡木船 -> 让执行者立刻坐上这艘船
#       -> 紧接着杀死执行者（死亡时仍处于骑乘状态）
#
# 用法（必须以玩家作为执行者，且执行位置/朝向无所谓）：
#   /execute as <玩家> at <玩家> run function nast:boat_ride_die
# 或直接由玩家执行：
#   /function nast:boat_ride_die
#
# 说明：
#   - 船带唯一 tag（nast_ride_die_boat），只认这一艘，避免误骑其它船。
#   - summon 用 ~ ~ ~（执行位置），所以 `execute at @s` 是必须的。
#   - 1.21.1 使用 /ride 命令挂载乘客。
# =====================================================================

# 1) 在执行者位置生成橡木船
execute at @s run summon minecraft:oak_boat ~ ~ ~ {Tags:["nast_ride_die_boat"]}

# 2) 让执行者骑上刚生成的这艘船（就近 3 格内、最近的、带 tag 的那一艘）
execute as @s at @s run ride @s mount @e[type=minecraft:oak_boat,tag=nast_ride_die_boat,distance=..3,limit=1,sort=nearest]

# 3) 立刻杀死执行者（此时执行者已经在船里）
kill @s
