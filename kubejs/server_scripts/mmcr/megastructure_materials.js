// NAST-051: containment glass for the forged star.
MMCREvents.server(event => {
    new MachineRecipeBuilderJS('mmcr:enderium_borosilicate_glass')
        .recipePool('mmcr:super_charging')
        .tickTime(100)
        .parallelized(true)
        .maxThreads(16)
        .itemInput('allthecompressed:glass_3x', 1)
        .itemInput('enderio:vibrant_alloy_ingot', 8)
        .itemInput('ae2:ender_dust', 32)
        .itemOutput('gt_deco_materials:enderium_borosilicate_glass', 1)
        .energyPerTick(10000000)
        .build()
})

// NAST-052: structural casing for the abyss drill and mantle forge.
ServerEvents.recipes(event => {
    event.shaped(Item.of('gt_deco_materials:solid_machine_casing', 16), [
        'SCS',
        'CAC',
        'SCS'
    ], {
        S: '#c:storage_blocks/steel',
        C: 'mmcr:basic_casing',
        A: 'mekanism:alloy_atomic'
    }).id('kubejs:construction/solid_machine_casing')
})
