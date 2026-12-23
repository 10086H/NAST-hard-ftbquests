// R03-3 · 选择性回收苯；B10 四路分馏仍在石化裂解塔。
MMCREvents.server(event => {
    const api = event.getAPI()
    // B25 · 精细化学反应器 · 加氢精制与苯回收
    new MachineRecipeBuilderJS('mmcr:nast_v/b25')
        .recipePool('mmcr:nast_v_chemistry')
        .tickTime(120)
        .parallelized(true)
        .maxThreads(2147483647)
        .fluidInput('modern_industrialization:steam_cracked_naphtha', 8000)
        .chemicalInput('mekanism:hydrogen', 500)
        .fluidOutputs([api.fluidStack('modern_industrialization:benzene', 2000)])
        .energyPerTick(1000000)
        .build()
})
