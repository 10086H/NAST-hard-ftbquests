// NAST-066: bulk crystalline pink slime ingots for the mantle forge.
MMCREvents.server(event => {
    new MachineRecipeBuilderJS('mmcr:mantle_crystalline_pink_slime')
        .recipePool('treeoflight:mantle_forge')
        .tickTime(20)
        .parallelized(true)
        .maxThreads(1)
        .itemInput('enderio_evolution:crystalline_alloy_ingot', 1600)
        .itemInput('industrialforegoing:pink_slime', 800)
        .itemOutput('enderio_evolution:crystalline_pink_slime_ingot', 1600)
        .energyPerTick(250000)
        .build()
})
