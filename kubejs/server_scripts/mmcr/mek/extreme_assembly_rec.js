// 移除原配方
ServerEvents.recipes(event => {
    event.remove({ output: 'bigreactors:energycore' });
    event.remove({ output: 'bigreactors:energizercell' });
});

// 编程式配方
const MachineRecipeBuilderJS = Java.loadClass("cn.howxu.mmcr.compat.kubejs.MachineRecipeBuilderJS");

MMCREvents.server(event => {
    new MachineRecipeBuilderJS("extreme_assembly:energycore")
        .recipePool("extreme_assembly")
        .parallelized(true)       //并行
        .maxThreads(4)   //线程
        .tickTime(20)
        .itemInput("bigreactors:magentite_block", 12)
        .itemInput("bigreactors:blutonium_block", 12)
        .itemInput("draconicevolution:energy_core", 4)
        .itemOutput("bigreactors:energycore", 1)
        .energyPerTick(100000000000)
        .build();

    new MachineRecipeBuilderJS("extreme_assembly:energizercell")
        .recipePool("extreme_assembly")
        .parallelized(true)       //并行
        .maxThreads(4)            //线程
        .tickTime(20)
        .itemInput("bigreactors:energycore", 12)
        .itemInput("bigreactors:insanite_block", 32)
        .itemOutput("bigreactors:energizercell", 1)
        .energyPerTick(100000000000000)
        .build();

    new MachineRecipeBuilderJS("extreme_assembly:creative_upgrade")
        .recipePool("extreme_assembly")
        .tickTime(20)
        .itemInput('enderio_evolution:stellar_alloy_block', 20)
        .itemInput('mekanismsun:supernova_alloy', 4)
        .itemInput('bigger_ae2:digital_singularity_flux_storage_cell', 1)
        .itemOutput('jdte:creative_upgrade', 1)
        .energyPerTick(200000000000000000)
        .build();






        
});
