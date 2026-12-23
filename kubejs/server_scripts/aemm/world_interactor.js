ServerEvents.recipes(event=>{

event.remove({output:"ae2mm:ae_world_interaction_machine"})
event.custom({
  "type": "minecraft:crafting_shaped",
  "pattern": [
    "A F",
    "WML",
    "TBH"
  ],
  "key": {
    "A": {
      "item": "minecraft:anvil"
    },
    "F": {
      "item": "minecraft:flint_and_steel"
    },
    "W": {
      "item": "minecraft:water_bucket"
    },
    "M": {
      "item": "ae2mm:ae_adaptive_compact_factory"
    },
    "L": {
      "item": "minecraft:lava_bucket"
    },
    "T": {
      "item": "minecraft:tnt"
    },
    "B": {
      "item": "minecraft:obsidian"
    },
    "H": {
      "item": "minecraft:beehive"
    }
  },
  "result": {
    "id": "ae2mm:ae_world_interaction_machine",
    "components": {
      "minecraft:block_state": {
        "rod": "false"
      }
    }
  }
}
)
event.custom({
  "type": "minecraft:crafting_shaped",
  "pattern": [
    "ARF",
    "WML",
    "TBH"
  ],
  "key": {
    "A": {
      "item": "minecraft:anvil"
    },
    "R": {
      "item": "minecraft:lightning_rod"
    },
    "F": {
      "item": "minecraft:flint_and_steel"
    },
    "W": {
      "item": "minecraft:water_bucket"
    },
    "M": {
      "item": "ae2mm:ae_adaptive_compact_factory"
    },
    "L": {
      "item": "minecraft:lava_bucket"
    },
    "T": {
      "item": "minecraft:tnt"
    },
    "B": {
      "item": "minecraft:obsidian"
    },
    "H": {
      "item": "minecraft:beehive"
    }
  },
  "result": {
    "id": "ae2mm:ae_world_interaction_machine"
  }
}
)

})