MMCREvents.server(event => {
    const api = event.getAPI();

    // 配方1：yellorium + cyanite -> blutonium
    new MachineRecipeBuilderJS("fission_reactor:yellorium_cyanite_to_blutonium")
        .recipePool("fission_reactor")
        .tickTime(1)
        .fluidInput("bigreactors:yellorium", 1000)
        .fluidInput("bigreactors:cyanite", 1000)
        .fluidOutputs([api.fluidStack("bigreactors:blutonium", 1000)])
        .oFEt(10000000)
        .parallelized(true)
        .build();

    // 配方2：yellorium + tangerium -> cyanite
    new MachineRecipeBuilderJS("fission_reactor:yellorium_tangerium_to_cyanite")
        .recipePool("fission_reactor")
        .tickTime(1)
        .fluidInput("bigreactors:yellorium", 1000)
        .fluidInput("bigreactors:tangerium", 1000)
        .fluidOutputs([api.fluidStack("bigreactors:cyanite", 1000)])
        .oFEt(100000000)
        .parallelized(true)
        .build();

    // 配方3：blutonium + cryomisi -> magentite
    new MachineRecipeBuilderJS("fission_reactor:blutonium_cryomisi_to_magentite")
        .recipePool("fission_reactor")
        .tickTime(1)
        .fluidInput("bigreactors:blutonium", 1000)
        .fluidInput("bigreactors:cryomisi", 1000)
        .fluidOutputs([api.fluidStack("bigreactors:magentite", 1000)])
        .oFEt(1000000000)
        .parallelized(true)
        .build();

    // 配方4：verderium + redfrigium -> rossinite
    new MachineRecipeBuilderJS("fission_reactor:verderium_redfrigium_to_rossinite_1")
        .recipePool("fission_reactor")
        .tickTime(1)
        .fluidInput("bigreactors:verderium", 1000)
        .fluidInput("bigreactors:redfrigium", 1000)
        .fluidOutputs([api.fluidStack("bigreactors:rossinite", 1000)])
        .oFEt(10000000000)
        .parallelized(true)
        .build();

    // 配方6：fissile_fuel -> nuclear_waste
    new MachineRecipeBuilderJS("fission_reactor:fissile_fuel_to_nuclear_waste")
        .recipePool("fission_reactor")
        .tickTime(1)
        .parallelized(true) //并行
        .priority(10)       // 优先级
        .maxThreads(4)      //线程
        .chemicalInput("mekanism:fissile_fuel", 1000)
        .chemicalOutput("mekanism:nuclear_waste", 100, 1.0)
        .oFEt(10000000)
        .build();

    // 配方7：spent_nuclear_waste + cryotheum_solution -> plutonium
    new MachineRecipeBuilderJS("fission_reactor:spent_nuclear_waste_to_plutonium")
        .recipePool("fission_reactor")
        .tickTime(1)
        .parallelized(true) //并行
        .priority(10)       // 优先级
        .maxThreads(4)      //线程
        .chemicalInput("mekanism:spent_nuclear_waste", 1000)
        .fluidInput("neoecoae:cryotheum_solution", 10)
        .chemicalOutput("mekanism:plutonium", 100, 1.0)
        .oFEt(10000000)
        .build();

        new MachineRecipeBuilderJS("fission_reactor:uraninite_to_fe")
        .recipePool("fission_reactor")
        .tickTime(1)
        .parallelized(true)
        .priority(10)
        .maxThreads(32)
        .itemInput("powah:uraninite",100)
        .oFEt(10000000)
        .build();


});
