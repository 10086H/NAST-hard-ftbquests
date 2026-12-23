ServerEvents.recipes(event=>{



    event.remove({type:'enderio:fire_crafting'})

    event.custom({
  "type": "enderio:fire_crafting",
  "base_blocks": [
    "minecraft:deepslate"
  ],
  "block_after_burning": "minecraft:deepslate",
  "dimensions": [
    "minecraft:overworld",
    "allthemodium:mining",
    "minecraft:the_nether"    
  ],
  "results": [
    {
      "chance": 1.0,
      "max_count": 8,
      "min_count": 3,
      "result": {
        "count": 2,
        "id": "enderio:grains_of_infinity"
      }
    }
  ]
})
event.custom({
  "type": "enderio:fire_crafting",
  "base_blocks": [
    "minecraft:bedrock"
  ],
  "block_after_burning": "minecraft:bedrock",
  "dimensions": [
    "minecraft:overworld",
    "allthemodium:mining",
    "minecraft:the_nether"    
  ],
  "results": [
    {
      "chance": 1.0,
      "max_count": 8,
      "min_count": 3,
      "result": {
        "count": 2,
        "id": "enderio:grains_of_infinity"
      }
    }
  ]
})
})