MMCREvents.server(event => {
    const api = event.getAPI();

    // 原石 -> 熔岩，耗电 1000 FE/t
    new MachineRecipeBuilderJS("mmcr:crucible/lava")
        .recipePool("mmcr:crucible")
        .parallelized(true) //并行
        .maxThreads(2147483647) //线程
        .tickTime(20)
        .itemInput("minecraft:cobblestone", 64)
        .fluidOutputs([api.fluidStack("minecraft:lava", 64000)])
        .energyPerTick(1000)
        .build();
});
