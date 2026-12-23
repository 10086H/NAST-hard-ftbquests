ServerEvents.recipes(event=>{
event.remove({"output":'ae2_gvt:black_hole_storage_cell'})

event.custom({
  "type": "ae2_gvt:fusion",
  "ingredients": [
       {
      "item": 'treeoflight:universe_in_sleeve',
      "count": 1
    },
    {
      "item": "ae2_gvt:graviton_storage_cell_256k",
      "count": 8
    },
    {
      "item": "ae2_gvt:planck_crafting_unit",
      "count": 16
    },
    {
      "item": "ae2_gvt:black_hole_core",
      "count": 16
    },
    {
      "item": "ae2_gvt:chaos_matter",
      "count": 64
    },
    {
      "item": "ae2_gvt:paradox_quantum_entangled_singularity",
      "count": 64
    },
    {
      "item": "ae2_gvt:paradox_processor",
      "count": 256
    }
  ],
  "keys": [
    {
      "#t": "ae2_gvt:graviton",
      "id": "graviton",
      "#": 65536
    },
    {
      "#t": "ae2_gvt:graviton",
      "id": "antigraviton",
      "#": 65536
    }
  ],
  "results": [
    {
      "id": "ae2_gvt:black_hole_storage_cell",
      "count": 1
    }
  ],
  "temperature": 5000000,
  "time": 600,
  "power": 0.0
}
)






// 以黑洞储存元件作为有限粒子工业的启动成本，制造可向 ME 网络提供
// 无限引力子与反引力子的元件。该配方不依赖无限精华或自身，避免形成循环。
event.custom({
  "type": "ae2_gvt:fusion",
  "ingredients": [
    { "item": "treeoflight:universe_in_sleeve", "count": 1 },
    { "item": "ae2_gvt:paradox_processor", "count": 8 },
    { "item": "ae2_gvt:chaos_matter", "count": 4 },
    { "item": "ae2_gvt:paradox_quantum_entangled_singularity", "count": 1 },
    { "item": "gt_deco_materials:graviton_field_constraint_casing", "count": 4 }
  ],
  "keys": [],
  "results": [
    { "id": "ae2_gvt:infinite_graviton_storage_cell", "count": 1 }
  ],
  "temperature": 5000000,
  "time": 1200,
  "power": 0.0
}).id("kubejs:infinite_graviton_storage_cell")
})