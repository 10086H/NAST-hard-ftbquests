MMCREvents.server(event => {
    const api = event.getAPI();

    // 水 -> 盐水
    new MachineRecipeBuilderJS("mmcr:hog_still/mekanism_brine")
        .recipePool("mmcr:hog_still")
        .tickTime(20)
        .parallelized(true)       //并行
        .maxThreads(2147483647)   //线程
        .fluidInput("minecraft:water", 10000000)
        .fluidOutputs([api.fluidStack("mekanism:brine", 1000000)])
        .energyPerTick(10000000)
        .build();

    // 盐水 -> 锂
    new MachineRecipeBuilderJS("mmcr:hog_still/mekanism_lithium")
        .recipePool("mmcr:hog_still")
        .tickTime(20)
        .parallelized(true)      //并行
        .maxThreads(2147483647)  //线程
        .fluidInput("mekanism:brine", 10000000)
        .fluidOutputs([api.fluidStack("mekanism:lithium", 1000000)])
        .energyPerTick(10000000)
        .build();

    // 含钋溶液 -> 钋-208
    new MachineRecipeBuilderJS("mmcr:hog_still/mekanism_extras_polonium-208")
        .recipePool("mmcr:hog_still")
        .tickTime(20)
        .parallelized(true)        //并行
        .maxThreads(2147483647)    //线程
        .fluidInput("mekanism_extras:polonium_containing_solution", 10000000)
        .fluidOutputs([api.fluidStack("mekanism_extras:polonium-208", 1000000)])
        .energyPerTick(10000000)
        .build();
});
