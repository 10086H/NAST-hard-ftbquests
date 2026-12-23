// 隐藏物品
RecipeViewerEvents.removeEntries('item', event => {
event.remove('modern_industrialization:stainless_steel_dust')
event.remove('mysticalagriculture:invar_seeds')
event.remove('mysticalagriculture:invar_essence')
event.remove('modern_industrialization:cupronickel_coil')
event.remove('gt_deco_materials:cupronickel_coil_block')

})

// 隐藏流体
RecipeViewerEvents.removeEntries('fluid', event => {
event.remove('modern_industrialization:hydrogen')
event.remove('modern_industrialization:oxygen')
event.remove('modern_industrialization:helium')
event.remove('modern_industrialization:nitrogen')

})