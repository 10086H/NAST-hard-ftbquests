const { $Component } = require("@package/java/awt");
const { $Float, $Integer } = require("@package/java/lang");
const { $MobEffect, $MobEffectInstance, $MobEffects } = require("@package/net/minecraft/world/effect");
const { $LivingEntity } = require("@package/net/minecraft/world/entity");
const { $Axolotl } = require("@package/net/minecraft/world/entity/animal/axolotl");

ServerEvents.recipes(event=>{

event.custom({
    "neoforge:conditions": [
    {
      "type": "neoforge:mod_loaded",
      "modid": "ifeu"
    }
  ],
  "type": "industrialforegoing:laser_drill_fluid",
  "catalyst": {
    "item":"minecraft:dragon_egg"
  },
  "entity_data": {
    "entity": {
      "type": "minecraft:axolotl"
    },
    "data": {
    },
    "display": "嫌美西螈身板太脆?为什么不试试对它使用龙首呢!"
  },
  "output": {
    "amount": 10,
    "fluid": "ifeu:liquid_dragon_breath"
  },
  "rarity": [
    {
      "biome_filter": {
        "blacklist": [],
        "whitelist": [
        ]
      },
      "depth_max": 256,
      "depth_min": -64,
      "dimension_filter": {
        "blacklist": [],
        "whitelist": []
      },
      "weight": 8
    }
  ]


})

})
ItemEvents.rightClicked('minecraft:dragon_head',event=>{
    var e=event.getTarget().entity;
if(e!=null && e instanceof $Axolotl)
{
    e.addEffect(new $MobEffectInstance($MobEffects.HEALTH_BOOST,$Integer.MAX_VALUE,50,true,false,true))
    e.addEffect(new $MobEffectInstance($MobEffects.REGENERATION,$Integer.MAX_VALUE,50,true,false,true))
    e.addEffect(new $MobEffectInstance($MobEffects.LUCK,$Integer.MAX_VALUE,50,true,false,true))
    event.getItem().shrink(1);
    event.getPlayer().sendSystemMessage('小美西螈像末影龙一样强壮了!')
    event.cancel()
  }

})