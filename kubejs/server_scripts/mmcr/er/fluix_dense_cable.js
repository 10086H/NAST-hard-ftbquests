// NAST-069: coat and bundle four glass cables per dense cable.
MMCREvents.server(event => {
    new MachineRecipeBuilderJS('flow_chemical_plant:fluix_dense_cable')
        .recipePool('flow_chemical_plant')
        .tickTime(20)
        .parallelized(true)
        .maxThreads(2147483647)
        .itemInput('ae2:fluix_glass_cable', 64)
        .fluidInput('modern_industrialization:polyethylene', 250)
        .itemOutput('ae2:fluix_covered_dense_cable', 16)
        .energyPerTick(10000)
        .build()
})
