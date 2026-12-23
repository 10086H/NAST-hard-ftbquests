// NAST-053: construction materials for the mantle forge.
MMCREvents.server(event => {
    new MachineRecipeBuilderJS('mmcr:mantle_adamantine_coil')
        .recipePool('treeoflight:advanced_materials')
        .tickTime(100)
        .parallelized(true)
        .maxThreads(1)
        .itemInput('enderio_evolution:stellar_alloy_ingot', 16)
        .itemInput('mekanism:superheating_element', 4)
        .itemInput('mekanism:ingot_refined_obsidian', 32)
        .itemOutput('gt_deco_materials:adamantine_coil_block', 8)
        .energyPerTick(100000000)
        .build()

    new MachineRecipeBuilderJS('mmcr:mantle_cosmic_glass')
        .recipePool('treeoflight:advanced_materials')
        .tickTime(100)
        .parallelized(true)
        .maxThreads(1)
        .itemInput('gt_deco_materials:enderium_borosilicate_glass', 4)
        .itemInput('ae2:singularity', 2)
        .itemInput('enderio_evolution:stellar_alloy_ingot', 8)
        .itemOutput('gt_deco_materials:cosmic_neutronium_borosilicate_glass', 4)
        .energyPerTick(1000000000)
        .build()
})

ServerEvents.recipes(event => {
    event.shaped('mmcr:mantle_forge_controller', [
        'ACA',
        'AFA',
        'AAA'
    ], {
        A: 'gt_deco_materials:adamantine_coil_block',
        C: 'mekanism:ultimate_control_circuit',
        F: 'mekanism:ultimate_smelting_factory'
    }).id('kubejs:construction/mantle_forge')
})
