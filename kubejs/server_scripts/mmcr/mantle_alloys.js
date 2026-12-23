// NAST-064: bulk stellar alloy for the mantle forge.
MMCREvents.server(event => {
    new MachineRecipeBuilderJS('mmcr:mantle_stellar_alloy')
        .recipePool('treeoflight:mantle_forge')
        .tickTime(20)
        .parallelized(true)
        .maxThreads(1)
        .itemInput('minecraft:nether_star', 14)
        .itemInput('enderio_evolution:melodic_alloy_ingot', 16)
        .itemInput('minecraft:clay_ball', 64)
        .itemOutput('enderio_evolution:stellar_alloy_ingot', 32)
        .energyPerTick(1000000)
        .build()
})
