MMCREvents.server(event => {
    const api = event.getAPI();

    // 铀锭 -> 黄铀流体
    new MachineRecipeBuilderJS("flow_chemical_plant:uranium_ingot_to_yellorium")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .tagInput("c:ingots/uranium", 1)
        .fluidOutputs([api.fluidStack("bigreactors:yellorium", 1000)])
        .energyPerTick(1000)
        .build();

    // 铀块 -> 黄铀流体
    new MachineRecipeBuilderJS("flow_chemical_plant:uranium_block_to_yellorium")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .tagInput("c:storage_blocks/uranium", 1)
        .fluidOutputs([api.fluidStack("bigreactors:yellorium", 9000)])
        .energyPerTick(1000)
        .build();

    // 蓝钇锭 -> 蓝钇流体
    new MachineRecipeBuilderJS("flow_chemical_plant:cyanite_ingot_to_cyanite")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .itemInput("bigreactors:cyanite_ingot", 1)
        .fluidOutputs([api.fluidStack("bigreactors:cyanite", 1000)])
        .energyPerTick(1000)
        .build();

    // 蓝钇块 -> 蓝钇流体
    new MachineRecipeBuilderJS("flow_chemical_plant:cyanite_block_to_cyanite")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .itemInput("bigreactors:cyanite_block", 1)
        .fluidOutputs([api.fluidStack("bigreactors:cyanite", 9000)])
        .energyPerTick(1000)
        .build();

    // 蓝钚锭 -> 蓝钚流体
    new MachineRecipeBuilderJS("flow_chemical_plant:blutonium_ingot_to_blutonium")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .itemInput("bigreactors:blutonium_ingot", 1)
        .fluidOutputs([api.fluidStack("bigreactors:blutonium", 1000)])
        .energyPerTick(1000)
        .build();

    // 蓝钚块 -> 蓝钚流体
    new MachineRecipeBuilderJS("flow_chemical_plant:blutonium_block_to_blutonium")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .itemInput("bigreactors:blutonium_block", 1)
        .fluidOutputs([api.fluidStack("bigreactors:blutonium", 9000)])
        .energyPerTick(1000)
        .build();

    // 磁铁矿锭 -> 磁铁矿流体
    new MachineRecipeBuilderJS("flow_chemical_plant:magentite_ingot_to_magentite")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .itemInput("bigreactors:magentite_ingot", 1)
        .fluidOutputs([api.fluidStack("bigreactors:magentite", 1000)])
        .energyPerTick(1000)
        .build();

    // 磁铁矿块 -> 磁铁矿流体
    new MachineRecipeBuilderJS("flow_chemical_plant:magentite_block_to_magentite")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .itemInput("bigreactors:magentite_block", 1)
        .fluidOutputs([api.fluidStack("bigreactors:magentite", 9000)])
        .energyPerTick(1000)
        .build();

    // 红石 + 雪块 -> 磁铁矿流体
    new MachineRecipeBuilderJS("flow_chemical_plant:redstone_snow_to_magentite")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .itemInput("minecraft:redstone", 1)
        .itemInput("minecraft:snow_block", 1)
        .fluidOutputs([api.fluidStack("bigreactors:magentite", 500)])
        .energyPerTick(1000)
        .build();

    // 角铅晶体 + 末影珍珠 -> 钽流体
    new MachineRecipeBuilderJS("flow_chemical_plant:anglesite_ender_pearl_to_tangerium")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .itemInput("bigreactors:anglesite_crystal", 1)
        .itemInput("minecraft:ender_pearl", 4)
        .fluidOutputs([api.fluidStack("bigreactors:tangerium", 500)])
        .energyPerTick(1000)
        .build();

    // 磁铁矿 + 钽 -> 红霜流体
    new MachineRecipeBuilderJS("flow_chemical_plant:magentite_tangerium_to_redfrigium")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .fluidInput("bigreactors:magentite", 1000)
        .fluidInput("bigreactors:tangerium", 1000)
        .fluidOutputs([api.fluidStack("bigreactors:redfrigium", 2000)])
        .energyPerTick(1000)
        .build();

    // 黄铀 + 蓝钚 -> 绿铀流体
    new MachineRecipeBuilderJS("flow_chemical_plant:yellorium_blutonium_to_verderium")
        .recipePool("flow_chemical_plant")
        .tickTime(20)
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .fluidInput("bigreactors:yellorium", 2000)
        .fluidInput("bigreactors:blutonium", 1000)
        .fluidOutputs([api.fluidStack("bigreactors:verderium", 1000)])
        .energyPerTick(1000)
        .build();
});
