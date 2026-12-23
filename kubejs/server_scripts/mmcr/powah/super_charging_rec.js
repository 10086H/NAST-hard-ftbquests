MMCREvents.server(event => {
    new MachineRecipeBuilderJS("mmcr:steel_energized")
        .recipePool("mmcr:super_charging")
        .tickTime(20)
        .parallelized(true)
        .maxThreads(16)
        .itemInput("minecraft:iron_ingot", 1)
        .itemInput("minecraft:gold_ingot", 1)
        .itemOutput("powah:steel_energized", 3)
        .energyPerTick(640)
        .build();

    new MachineRecipeBuilderJS("mmcr:crystal_blazing")
        .recipePool("mmcr:super_charging")
        .tickTime(20)
        .parallelized(true)
        .maxThreads(16)
        .itemInput("minecraft:blaze_powder", 4)
        .itemOutput("powah:crystal_blazing", 2)
        .energyPerTick(12000)
        .build();

    new MachineRecipeBuilderJS("mmcr:crystal_niotic")
        .recipePool("mmcr:super_charging")
        .tickTime(20)
        .parallelized(true)
        .maxThreads(16)
        .itemInput("minecraft:diamond", 4)
        .itemOutput("powah:crystal_niotic", 5)
        .energyPerTick(50000)
        .build();

    new MachineRecipeBuilderJS("mmcr:crystal_spirited")
        .recipePool("mmcr:super_charging")
        .tickTime(20)
        .parallelized(true)
        .maxThreads(16)
        .itemInput("minecraft:emerald", 4)
        .itemOutput("powah:crystal_spirited", 5)
        .energyPerTick(100000)
        .build();

    new MachineRecipeBuilderJS("mmcr:crystal_nitro")
        .recipePool("mmcr:super_charging")
        .tickTime(20)
        .parallelized(true)
        .maxThreads(16)
        .itemInput("minecraft:redstone_block", 2)
        .itemInput("powah:blazing_crystal_block", 1)
        .itemInput("minecraft:nether_star", 1)
        .itemOutput("powah:crystal_nitro", 20)
        .energyPerTick(1000000)
        .build();

    new MachineRecipeBuilderJS("mmcr:netherite_upgrade_template_copy")
        .recipePool("mmcr:super_charging")
        .tickTime(20)
        .parallelized(true)
        .maxThreads(16)
        .notConsumableItemInput("minecraft:netherite_upgrade_smithing_template", 1)
        .itemInput("minecraft:diamond_block", 2)
        .itemInput("minecraft:netherrack", 4)
        .itemOutput("minecraft:netherite_upgrade_smithing_template", 4)
        .energyPerTick(100000)
        .build();
});
