MMCREvents.server(event => {
    // B28 · 高分子聚合厂 · 一批 B10 的副产丙烯经聚合、水冷压片制成塑料。
    new MachineRecipeBuilderJS('mmcr:nast_v/b28')
        .recipePool('mmcr:nast_v_polymer')
        .tickTime(80)
        .parallelized(true)
        .maxThreads(2147483647)
        .fluidInput('modern_industrialization:propene', 3200)
        .fluidInput('minecraft:water', 500)
        .itemOutput('industrialforegoing:plastic', 16)
        .energyPerTick(1000000)
        .build()
})
