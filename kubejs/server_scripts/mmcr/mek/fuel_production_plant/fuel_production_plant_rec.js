MMCREvents.server(event => {
   new MachineRecipeBuilderJS("fission_fuel_production")
   .recipePool("mmcr:fuel_production_plant")
   .tickTime(20)
   .parallelized(true)
   .maxThreads(4)
   .itemInput('alltheores:sulfur_block',1)
   .itemInput('mekanism:block_fluorite',1)
   .itemInput('mekanism:block_uranium',2)
   .fluidInput('minecraft:water',1800)
   .chemicalOutput("mekanism:fissile_fuel",18000,1.0)
   .energyPerTick(100000)
   .build()
   
   new MachineRecipeBuilderJS("fusion_fuel_production")
   .recipePool("mmcr:fuel_production_plant")
   .tickTime(1)
   .parallelized(true)
   .maxThreads(4)
   .fluidInput('minecraft:water',50000)
   .notConsumableItemInput('mekanism:upgrade_filter',64)
   .energyPerTick(1000000)
   .chemicalOutput("mekanismgenerators:fusion_fuel",1000,1.0)
   .build()
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
    /* new MachineRecipeBuilderJS("fuel_production_plant:sulfuric_acid")
        .recipePool("mmcr:fuel_production_plant")
        .tickTime(1)
        .parallelized(true)   // 并行
        .maxThreads(4)        // 线程
        .notConsumableItemInput("mekanism:chemical_oxidizer", 1)
        .notConsumableItemInput("mekanism:chemical_infuser", 1)
        .notConsumableItemInput("mekanism:rotary_condensentrator", 1)
        .notConsumableItemInput("mekanism:electrolytic_separator", 1)
        .fluidInput("minecraft:water", 10000)
        .tagInput("c:dusts/sulfur", 1000)
        .chemicalOutput("mekanism:sulfuric_acid", 5000, 1)
        .energyPerTick(100000)
        .build();

    new MachineRecipeBuilderJS("fuel_production_plant:fissile_fuel")
        .recipePool("mmcr:fuel_production_plant")
        .tickTime(1)
        .parallelized(true)   // 并行
        .maxThreads(4)        // 线程
        .notConsumableItemInput('mekanism:chemical_dissolution_chamber', 1)
        .itemInput('mekanism:fluorite_gem', 1)
        .chemicalInput("mekanism:sulfuric_acid", 100)
        .chemicalOutput("mekanism:hydrofluoric_acid", 1000, 1.0)
        .energyPerTick(100000)
        .build();

    new MachineRecipeBuilderJS("fuel_production_plant:uranium_hexafluoride")
        .recipePool("mmcr:fuel_production_plant")
        .tickTime(1)
        .parallelized(true)   // 并行
        .maxThreads(4)        // 线程
        .notConsumableItemInput('mekanism:chemical_infuser', 1)
        .chemicalInput("mekanism:hydrofluoric_acid", 1000)
        .chemicalInput("mekanism:uranium_oxide", 1000)
        .chemicalOutput("mekanism:uranium_hexafluoride", 2000, 1.0)
        .energyPerTick(100000)
        .build();
        
    new MachineRecipeBuilderJS("fuel_production_plant:tritium")
        .recipePool("mmcr:fuel_production_plant")
        .tickTime(1)
        .parallelized(true)   // 并行
        .maxThreads(4)        // 线程
        .notConsumableItemInput('compactmekanismmachines:compact_thermal_evaporation', 1)
        .notConsumableItemInput('mekanism:rotary_condensentrator', 1)
        .notConsumableItemInput('mekanism:solar_neutron_activator', 1)
        .fluidInput("minecraft:water", 100000)
        .chemicalOutput("mekanismgenerators:tritium", 10000, 1)
        .energyPerTick(100000)
        .build();

    new MachineRecipeBuilderJS("fuel_production_plant:deuterium")
        .recipePool("mmcr:fuel_production_plant")
        .tickTime(1)
        .parallelized(true)   // 并行
        .maxThreads(4)        // 线程
        .notConsumableItemInput('mekanism:electric_pump', 1)
        .notConsumableItemInput('mekanism:electrolytic_separator', 1)
        .notConsumableItemInput('mekanism:upgrade_filter', 1)
        .fluidInput("minecraft:water", 100000)
        .chemicalOutput("mekanismgenerators:deuterium", 10000, 1)
        .energyPerTick(100000)
        .build();


    new MachineRecipeBuilderJS("fuel_production_plant:rich_naquadah_fuel")
        .recipePool("mmcr:fuel_production_plant")
        .tickTime(1)
        .parallelized(true)   // 并行
        .maxThreads(4)        // 线程
        .notConsumableItemInput('mekanism:chemical_dissolution_chamber', 1)
        .notConsumableItemInput('mekanism_extras:advanced_electric_pump', 1)
        .notConsumableItemInput('mekanism:rotary_condensentrator', 1)
        .notConsumableItemInput('mekanism_extras:upgrade_ionic_membrane', 1)
        .itemInput('mekanism_extras:ingot_naquadah', 1)
        .chemicalInput("mekanism:hydrofluoric_acid", 600)
        .chemicalOutput("mekanism_extras:rich_naquadah_fuel", 100, 1)
        .energyPerTick(100000)
        .build();

    new MachineRecipeBuilderJS("fuel_production_plant:rich_uranium_fuel")
        .recipePool("mmcr:fuel_production_plant")
        .tickTime(1)
        .parallelized(true)   // 并行
        .maxThreads(4)        // 线程
        .notConsumableItemInput('mekanism_extras:advanced_electric_pump', 1)
        .notConsumableItemInput('mekanism:rotary_condensentrator', 1)
        .notConsumableItemInput('mekanism_extras:upgrade_ionic_membrane', 1)
        .chemicalInput("mekanism:uranium_hexafluoride", 1000)
        .chemicalOutput("mekanism_extras:rich_uranium_fuel", 1000, 1)
        .energyPerTick(100000)
        .build();*/

});
