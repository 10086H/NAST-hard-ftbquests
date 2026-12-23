// 移除唯一产出流体筛分机的合成配方
ServerEvents.recipes(event => {
    event.remove({ output: 'industrialforegoing:fluid_sieving_machine' })
})

// 把机器本体从 JEI/REI/EMI 物品列表隐藏
RecipeViewerEvents.removeEntries('item', event => {
    event.remove('industrialforegoing:fluid_sieving_machine')
})

// 隐藏整个“流体筛分”JEI 分类（包括用粉尘查看筛分配方的入口）
RecipeViewerEvents.removeCategories(event => {
    event.remove('industrialforegoing:ore_sieve')
})