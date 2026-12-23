// NAST-065: one batch supplies two batches of stellar alloy.
MMCREvents.server(event => {
    new MachineRecipeBuilderJS('mmcr:mantle_melodic_alloy')
        .recipePool('treeoflight:mantle_forge')
        .tickTime(20)
        .parallelized(true)
        .maxThreads(1)
        .itemInput('enderio_evolution:crystalline_pink_slime_ingot', 14)
        .itemInput('minecraft:popped_chorus_fruit', 16)
        .itemInput('enderio:end_steel_ingot', 16)
        .itemOutput('enderio_evolution:melodic_alloy_ingot', 32)
        .energyPerTick(500000)
        .build()
})
