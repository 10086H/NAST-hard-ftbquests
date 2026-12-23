ServerEvents.recipes(event => {
    /*
event.remove({ output: 'ae2omnicells:omni_cell_component_1k' });
event.remove({ output: 'ae2omnicells:omni_cell_component_4k' });
event.remove({ output: 'ae2omnicells:omni_cell_component_16k' });
event.remove({ output: 'ae2omnicells:omni_cell_component_64k' });
event.remove({ output: 'ae2omnicells:omni_cell_component_256k' });
event.remove({ output: 'ae2omnicells:omni_cell_component_1m' });
event.remove({ output: 'ae2omnicells:omni_cell_component_4m' });
event.remove({ output: 'ae2omnicells:omni_cell_component_16m' });
event.remove({ output: 'ae2omnicells:omni_cell_component_64m' });
event.remove({ output: 'ae2omnicells:omni_cell_component_256m' });

event.remove({ output: 'ae2omnicells:complex_omni_cell_component_1k' });
event.remove({ output: 'ae2omnicells:complex_omni_cell_component_4k' });
event.remove({ output: 'ae2omnicells:complex_omni_cell_component_16k' });
event.remove({ output: 'ae2omnicells:complex_omni_cell_component_64k' });
event.remove({ output: 'ae2omnicells:complex_omni_cell_component_256k' });
event.remove({ output: 'ae2omnicells:complex_omni_cell_component_1m' });
event.remove({ output: 'ae2omnicells:complex_omni_cell_component_4m' });
event.remove({ output: 'ae2omnicells:complex_omni_cell_component_16m' });
event.remove({ output: 'ae2omnicells:complex_omni_cell_component_64m' });
event.remove({ output: 'ae2omnicells:complex_omni_cell_component_256m' });

event.remove({ output: 'ae2omnicells:quantum_omni_cell_component_1k' });
event.remove({ output: 'ae2omnicells:quantum_omni_cell_component_4k' });
event.remove({ output: 'ae2omnicells:quantum_omni_cell_component_16k' });
event.remove({ output: 'ae2omnicells:quantum_omni_cell_component_64k' });
event.remove({ output: 'ae2omnicells:quantum_omni_cell_component_256k' });
event.remove({ output: 'ae2omnicells:quantum_omni_cell_component_1m' });
event.remove({ output: 'ae2omnicells:quantum_omni_cell_component_4m' });
event.remove({ output: 'ae2omnicells:quantum_omni_cell_component_16m' });
event.remove({ output: 'ae2omnicells:quantum_omni_cell_component_64m' });
event.remove({ output: 'ae2omnicells:quantum_omni_cell_component_256m' });
*/
});
MMCREvents.server(event => {
// =================================================================================================
// mmcr:time_fluid_source
new MachineRecipeBuilderJS("mmcr:time_fluid_source")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("jdte:extended_time_accelerator", 64)
    .itemInput("ae2lt:advanced_wireless_overloaded_controller", 64)
    .itemInput("bigger_ae2:digital_singularity_fluid_storage_cell", 1)
    .itemOutput("jdte:time_fluid_source", 1)
    .energyPerTick(1000000)
    .build();

// mmcr:firmament_dust_infinity_cell
new MachineRecipeBuilderJS("mmcr:firmament_dust_infinity_cell")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2:creative_energy_cell", 1)
    .itemInput("ae2omnicells:creative_ae_cell_long", 4)
    .itemInput("mekanismsun:supernova_control_circuit", 2)
    .itemOutput("kubejs:firmament_dust_infinity_cell", 1)
    .energyPerTick(1000000)
    .build();
/*
// =================================================================================================
// ===== 1K 全能元件 =====
new MachineRecipeBuilderJS("mmcr:omni_cell_component_1k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:omni_link_processor", 1)
    .itemInput("ae2omnicells:ender_ingot", 4)
    .itemInput("minecraft:redstone", 4)
    .itemOutput("ae2omnicells:omni_cell_component_1k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 4K 全能元件 =====
new MachineRecipeBuilderJS("mmcr:omni_cell_component_4k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:omni_link_processor", 1)
    .itemInput("ae2omnicells:omni_cell_component_1k", 1)
    .itemInput("minecraft:redstone", 4)
    .itemOutput("ae2omnicells:omni_cell_component_4k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 16K 全能元件 =====
new MachineRecipeBuilderJS("mmcr:omni_cell_component_16k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:omni_link_processor", 1)
    .itemInput("ae2omnicells:omni_cell_component_4k", 1)
    .itemInput("minecraft:redstone", 4)
    .itemOutput("ae2omnicells:omni_cell_component_16k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 64K 全能元件 =====
new MachineRecipeBuilderJS("mmcr:omni_cell_component_64k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:omni_link_processor", 1)
    .itemInput("ae2omnicells:omni_cell_component_16k", 1)
    .itemInput("minecraft:redstone", 4)
    .itemOutput("ae2omnicells:omni_cell_component_64k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 256K 全能元件 =====
new MachineRecipeBuilderJS("mmcr:omni_cell_component_256k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:omni_link_processor", 1)
    .itemInput("ae2omnicells:omni_cell_component_64k", 1)
    .itemInput("minecraft:redstone", 4)
    .itemOutput("ae2omnicells:omni_cell_component_256k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 1M 全能元件 =====
new MachineRecipeBuilderJS("mmcr:omni_cell_component_1m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:omni_link_processor", 1)
    .itemInput("ae2omnicells:omni_cell_component_256k", 1)
    .itemInput("minecraft:redstone", 4)
    .itemOutput("ae2omnicells:omni_cell_component_1m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 4M 全能元件 =====
new MachineRecipeBuilderJS("mmcr:omni_cell_component_4m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:omni_link_processor", 1)
    .itemInput("ae2omnicells:omni_cell_component_1m", 1)
    .itemInput("minecraft:redstone", 4)
    .itemOutput("ae2omnicells:omni_cell_component_4m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 16M 全能元件 =====
new MachineRecipeBuilderJS("mmcr:omni_cell_component_16m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:omni_link_processor", 1)
    .itemInput("ae2omnicells:omni_cell_component_4m", 1)
    .itemInput("minecraft:redstone", 4)
    .itemOutput("ae2omnicells:omni_cell_component_16m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 64M 全能元件 =====
new MachineRecipeBuilderJS("mmcr:omni_cell_component_64m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:omni_link_processor", 1)
    .itemInput("ae2omnicells:omni_cell_component_16m", 1)
    .itemInput("minecraft:redstone", 4)
    .itemOutput("ae2omnicells:omni_cell_component_64m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 256M 全能元件 =====
new MachineRecipeBuilderJS("mmcr:omni_cell_component_256m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:omni_link_processor", 1)
    .itemInput("ae2omnicells:omni_cell_component_64m", 1)
    .itemInput("minecraft:redstone", 4)
    .itemOutput("ae2omnicells:omni_cell_component_256m", 1)
    .energyPerTick(1000000)
    .build();

// =================================================================================================
// ===== 复杂全能元件 1K =====
new MachineRecipeBuilderJS("mmcr:complex_omni_cell_component_1k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:glowstone_dust", 4)
    .itemInput("ae2omnicells:complex_link_processor", 4)
    .itemInput("ae2omnicells:omni_cell_component_1k", 1)
    .itemOutput("ae2omnicells:complex_omni_cell_component_1k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 复杂全能元件 4K =====
new MachineRecipeBuilderJS("mmcr:complex_omni_cell_component_4k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:complex_link_processor", 4)
    .itemInput("ae2omnicells:complex_omni_cell_component_1k", 1)
    .itemOutput("ae2omnicells:complex_omni_cell_component_4k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 复杂全能元件 16K =====
new MachineRecipeBuilderJS("mmcr:complex_omni_cell_component_16k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:complex_link_processor", 4)
    .itemInput("ae2omnicells:complex_omni_cell_component_4k", 1)
    .itemOutput("ae2omnicells:complex_omni_cell_component_16k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 复杂全能元件 64K =====
new MachineRecipeBuilderJS("mmcr:complex_omni_cell_component_64k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:complex_link_processor", 4)
    .itemInput("ae2omnicells:complex_omni_cell_component_16k", 1)
    .itemOutput("ae2omnicells:complex_omni_cell_component_64k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 复杂全能元件 256K =====
new MachineRecipeBuilderJS("mmcr:complex_omni_cell_component_256k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:complex_link_processor", 4)
    .itemInput("ae2omnicells:complex_omni_cell_component_64k", 1)
    .itemOutput("ae2omnicells:complex_omni_cell_component_256k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 复杂全能元件 1M =====
new MachineRecipeBuilderJS("mmcr:complex_omni_cell_component_1m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:complex_link_processor", 4)
    .itemInput("ae2omnicells:complex_omni_cell_component_256k", 1)
    .itemOutput("ae2omnicells:complex_omni_cell_component_1m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 复杂全能元件 4M =====
new MachineRecipeBuilderJS("mmcr:complex_omni_cell_component_4m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:complex_link_processor", 4)
    .itemInput("ae2omnicells:complex_omni_cell_component_1m", 1)
    .itemOutput("ae2omnicells:complex_omni_cell_component_4m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 复杂全能元件 16M =====
new MachineRecipeBuilderJS("mmcr:complex_omni_cell_component_16m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:complex_link_processor", 4)
    .itemInput("ae2omnicells:complex_omni_cell_component_4m", 1)
    .itemOutput("ae2omnicells:complex_omni_cell_component_16m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 复杂全能元件 64M =====
new MachineRecipeBuilderJS("mmcr:complex_omni_cell_component_64m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:complex_link_processor", 4)
    .itemInput("ae2omnicells:complex_omni_cell_component_16m", 1)
    .itemOutput("ae2omnicells:complex_omni_cell_component_64m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 复杂全能元件 256M =====
new MachineRecipeBuilderJS("mmcr:complex_omni_cell_component_256m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:complex_link_processor", 4)
    .itemInput("ae2omnicells:complex_omni_cell_component_64m", 1)
    .itemOutput("ae2omnicells:complex_omni_cell_component_256m", 1)
    .energyPerTick(1000000)
    .build();

// =================================================================================================
// ===== 量子全能元件 1K =====
new MachineRecipeBuilderJS("mmcr:quantum_omni_cell_component_1k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("ae2omnicells:complex_omni_cell_component_1k", 1)
    .itemInput("ae2omnicells:charged_ender_ingot", 4)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 1)
    .itemOutput("ae2omnicells:quantum_omni_cell_component_1k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 量子全能元件 4K =====
new MachineRecipeBuilderJS("mmcr:quantum_omni_cell_component_4k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:quantum_omni_cell_component_1k", 1)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 1)
    .itemOutput("ae2omnicells:quantum_omni_cell_component_4k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 量子全能元件 16K =====
new MachineRecipeBuilderJS("mmcr:quantum_omni_cell_component_16k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:quantum_omni_cell_component_4k", 1)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 1)
    .itemOutput("ae2omnicells:quantum_omni_cell_component_16k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 量子全能元件 64K =====
new MachineRecipeBuilderJS("mmcr:quantum_omni_cell_component_64k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:quantum_omni_cell_component_16k", 1)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 1)
    .itemOutput("ae2omnicells:quantum_omni_cell_component_64k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 量子全能元件 256K =====
new MachineRecipeBuilderJS("mmcr:quantum_omni_cell_component_256k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:quantum_omni_cell_component_64k", 1)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 1)
    .itemOutput("ae2omnicells:quantum_omni_cell_component_256k", 1)
    .energyPerTick(1000000)
    .build();

// ===== 量子全能元件 1M =====
new MachineRecipeBuilderJS("mmcr:quantum_omni_cell_component_1m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:quantum_omni_cell_component_256k", 1)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 1)
    .itemOutput("ae2omnicells:quantum_omni_cell_component_1m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 量子全能元件 4M =====
new MachineRecipeBuilderJS("mmcr:quantum_omni_cell_component_4m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:quantum_omni_cell_component_1m", 1)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 1)
    .itemOutput("ae2omnicells:quantum_omni_cell_component_4m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 量子全能元件 16M =====
new MachineRecipeBuilderJS("mmcr:quantum_omni_cell_component_16m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:quantum_omni_cell_component_4m", 1)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 1)
    .itemOutput("ae2omnicells:quantum_omni_cell_component_16m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 量子全能元件 64M =====
new MachineRecipeBuilderJS("mmcr:quantum_omni_cell_component_64m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:quantum_omni_cell_component_16m", 1)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 1)
    .itemOutput("ae2omnicells:quantum_omni_cell_component_64m", 1)
    .energyPerTick(1000000)
    .build();

// ===== 量子全能元件 256M =====
new MachineRecipeBuilderJS("mmcr:quantum_omni_cell_component_256m")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput("minecraft:redstone", 4)
    .itemInput("ae2omnicells:quantum_omni_cell_component_64m", 1)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 1)
    .itemOutput("ae2omnicells:quantum_omni_cell_component_256m", 1)
    .energyPerTick(1000000)
    .build();
*/
new MachineRecipeBuilderJS('gt_deco_materials:quantum_processor')
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('ae2ts:time_processor', 16)
    .itemInput('ae2ts:time_crystal', 24)
    .itemInput("ae2omnicells:multidimensional_expansion_processor", 64)
    .itemOutput('gt_deco_materials:quantum_processor', 1)
    .energyPerTick(1000000)
    .build();


new MachineRecipeBuilderJS('gt_deco_materials:quantum_processor_assembly')
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('gt_deco_materials:quantum_processor', 2)
    .itemInput('ae2ts:lux_crystal', 32)
    .itemInput('ae2ts:time_storage_component_256m', 4)
    .itemOutput('gt_deco_materials:quantum_processor_assembly', 1)
    .energyPerTick(1000000)
    .build();


new MachineRecipeBuilderJS('gt_deco_materials:quantum_processor_computer')
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('gt_deco_materials:quantum_processor_assembly', 2)
    .itemInput('ae2ts:space_constraint_cube', 16)
    .itemInput('ae2ts:time_constraint_cube', 64)
    .itemOutput('gt_deco_materials:quantum_processor_computer', 1)
    .energyPerTick(1000000)
    .build();


new MachineRecipeBuilderJS('gt_deco_materials:quantum_processor_mainframe')
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('ae2ts:entropy', 128)
    .itemInput('gt_deco_materials:quantum_processor_computer', 2)
    .itemInput("ae2ts:stellar_pulsation", 8)
    .itemInput('ae2ts:topological_processor',64)
    .itemOutput('gt_deco_materials:quantum_processor_mainframe', 1)
    .energyPerTick(1000000)
    .build();


new MachineRecipeBuilderJS('gt_deco_materials:nano_processor')
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('ae2_gvt:gravity_processor', 64)
    .itemInput('ae2_gvt:gravity_crystal', 128)
    .itemInput('ae2_gvt:gravity_alloy_ingot',16)
    .itemOutput('gt_deco_materials:nano_processor', 1)
    .energyPerTick(1000000)
    .build();

new MachineRecipeBuilderJS('gt_deco_materials:nano_processor_assembly')
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('gt_deco_materials:nano_processor', 2)
    .itemInput('ae2_gvt:antigravity_processor', 64)
    .itemInput('ae2_gvt:antigravity_alloy_ingot',16)
    .itemOutput('gt_deco_materials:nano_processor_assembly', 1)
    .energyPerTick(1000000)
    .build();


new MachineRecipeBuilderJS('gt_deco_materials:nano_processor_computer')
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('gt_deco_materials:nano_processor_assembly', 2)
    .itemInput('ae2_gvt:paradox_processor', 64)
    .itemInput('ae2_gvt:paradox_alloy_ingot',16)
    .itemOutput('gt_deco_materials:nano_processor_computer', 1)
    .energyPerTick(1000000)
    .build();
    
new MachineRecipeBuilderJS('gt_deco_materials:nano_processor_mainframe')
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('gt_deco_materials:nano_processor_computer', 2)
    .itemInput('ae2_gvt:paradox_alloy_plate', 4096)
    .itemInput('ae2_gvt:chaos_matter',1024)
    .itemOutput('gt_deco_materials:nano_processor_mainframe', 1)
    .energyPerTick(1000000)
    .build();

new MachineRecipeBuilderJS("mmcr:cell_component_4k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('minecraft:redstone', 4)
    .itemInput('ae2:calculation_processor', 1)
    .itemInput('ae2:cell_component_1k', 1)
    .itemOutput('ae2:cell_component_4k', 1)
    .energyPerTick(1000000)
    .build();

new MachineRecipeBuilderJS("mmcr:cell_component_16k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('minecraft:redstone', 4)
    .itemInput('ae2:calculation_processor', 1)
    .itemInput('ae2:cell_component_4k', 1)
    .itemOutput('ae2:cell_component_16k', 1)
    .energyPerTick(1000000)
    .build();

new MachineRecipeBuilderJS("mmcr:cell_component_64k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('minecraft:redstone', 4)
    .itemInput('ae2:calculation_processor', 1)
    .itemInput('ae2:cell_component_16k', 1)
    .itemOutput('ae2:cell_component_64k', 1)
    .energyPerTick(1000000)
    .build();

new MachineRecipeBuilderJS("mmcr:cell_component_256k")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('minecraft:redstone', 4)
    .itemInput('ae2:calculation_processor', 1)
    .itemInput('ae2:cell_component_64k', 1)
    .itemOutput('ae2:cell_component_256k', 1)
    .energyPerTick(1000000)
    .build();

new MachineRecipeBuilderJS("mmcr:energy_tablet_batch")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('minecraft:gold_ingot', 32)
    .itemInput('mekanism:alloy_infused', 24)
    .itemInput('minecraft:redstone', 48)
    .itemOutput('mekanism:energy_tablet', 16)
    .energyPerTick(1000000)
    .build();

new MachineRecipeBuilderJS("mmcr:supernova_induction_cell_batch")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('mekanism_extras:infinite_induction_cell', 7)
    .itemInput('mekanismsun:supernova_energy_cube', 2)
    .itemInput('mekanismsun:supernova_alloy', 8)
    .itemOutput('mekanismsun:supernova_induction_cell', 2)
    .energyPerTick(1000000)
    .build();

new MachineRecipeBuilderJS("mmcr:supernova_induction_provider_batch")
    .recipePool("mmcr:advanced_component_assembly_machine")
    .parallelized(true)
    .maxThreads(4)
    .tickTime(20)
    .itemInput('mekanism_extras:infinite_induction_provider', 7)
    .itemInput('mekanismsun:supernova_energy_cube', 2)
    .itemInput('mekanismsun:supernova_control_circuit', 8)
    .itemOutput('mekanismsun:supernova_induction_provider', 2)
    .energyPerTick(1000000)
    .build();

});
