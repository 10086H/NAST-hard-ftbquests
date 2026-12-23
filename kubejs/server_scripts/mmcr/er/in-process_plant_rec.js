MMCREvents.server(event => {
    const api = event.getAPI();

    //
    new MachineRecipeBuilderJS("in-process_plant:cyanite_ingot_to_blutonium_ingot")
        .recipePool("in-process_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .fluidInput("minecraft:water", 1000)
        .itemInput("bigreactors:cyanite_ingot", 2)
        .itemOutput("bigreactors:blutonium_ingot", 1)
        .energyPerTick(1000)
        .build();

    // 
    new MachineRecipeBuilderJS("in-process_plant:blutonium_ingot_to_ludicrite_ingot")
        .recipePool("in-process_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .fluidInput("bigreactors:cyanite", 1000)
        .itemInput("bigreactors:blutonium_ingot", 2)
        .itemOutput("bigreactors:ludicrite_ingot", 1)
        .energyPerTick(1000)
        .build();

    // 
    new MachineRecipeBuilderJS("in-process_plant:ludicrite_ingot_to_ridiculite_ingot")
        .recipePool("in-process_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .fluidInput("bigreactors:magentite", 1000)
        .itemInput("bigreactors:ludicrite_ingot", 2)
        .itemOutput("bigreactors:ridiculite_ingot", 1)
        .energyPerTick(1000)
        .build();

    // 
    new MachineRecipeBuilderJS("in-process_plant:ridiculite_ingot_to_inanite_ingot")
        .recipePool("in-process_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .fluidInput("bigreactors:rossinite", 1000)
        .itemInput("bigreactors:ridiculite_ingot", 2)
        .itemOutput("bigreactors:inanite_ingot", 1)
        .energyPerTick(1000)
        .build();

    // 
    new MachineRecipeBuilderJS("in-process_plant:benitoite_crystal_to_insanite_ingot")
        .recipePool("in-process_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .fluidInput("bigreactors:rossinite", 2000)
        .itemInput("bigreactors:benitoite_crystal", 16)
        .itemOutput("bigreactors:insanite_ingot", 1)
        .energyPerTick(1000)
        .build();

    // NAST-037 批量加工
    new MachineRecipeBuilderJS("in-process_plant:cyanite_block_to_blutonium_block")
        .recipePool("in-process_plant")
        .tickTime(60)
        .parallelized(true)
        .maxThreads(2147483647)
        .fluidInput("minecraft:water", 9000)
        .itemInput("bigreactors:cyanite_block", 2)
        .itemOutput("bigreactors:blutonium_block", 1)
        .energyPerTick(3000)
        .build();

    // NAST-038 批量加工
    new MachineRecipeBuilderJS("in-process_plant:blutonium_block_to_ludicrite_ingot")
        .recipePool("in-process_plant")
        .tickTime(60)
        .parallelized(true)
        .maxThreads(2147483647)
        .fluidInput("bigreactors:cyanite", 9000)
        .itemInput("bigreactors:blutonium_block", 2)
        .itemOutput("bigreactors:ludicrite_ingot", 9)
        .energyPerTick(3000)
        .build();
});
