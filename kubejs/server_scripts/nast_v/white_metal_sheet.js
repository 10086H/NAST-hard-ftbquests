// V07-E1 · 白色金属板方块
MMCREvents.server(event => {
    new MachineRecipeBuilderJS('mmcr:nast_v/building/white_metal_sheet')
        .recipePool('treeoflight:advanced_materials')
        .tickTime(20)
        .parallelized(true)
        .maxThreads(1)
        .itemInput('industrialforegoing:plastic', 8)
        .itemInput('mekanism:ingot_steel', 8)
        .itemInput('minecraft:white_dye', 1)
        .itemOutput('gt_deco_materials:white_metal_sheet', 8)
        .energyPerTick(1000000)
        .build()
})
