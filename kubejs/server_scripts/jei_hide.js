// 隐藏物品
RecipeViewerEvents.removeEntries('item', event => {
event.remove('modern_industrialization:stainless_steel_dust')
event.remove('mysticalagriculture:invar_seeds')
event.remove('mysticalagriculture:invar_essence')

})

// 隐藏流体
RecipeViewerEvents.removeEntries('fluid', event => {
event.remove('modern_industrialization:hydrogen')
event.remove('modern_industrialization:oxygen')
event.remove('modern_industrialization:helium')
event.remove('modern_industrialization:nitrogen')

})