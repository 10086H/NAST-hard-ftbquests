// DRILL-004. Each extraction tower selects one pool with M.
MMCREvents.server(event => {
    function extract(id, output, amount, ticks, power, chemical) {
        const recipe = new MachineRecipeBuilderJS(id)
            .recipePool(id)
            .requiredHost('mmcr:abyss_drill')
            .tickTime(ticks)
            .energyPerTick(power)
        if (chemical) recipe.chemicalOutput(output, amount, 1.0)
        else recipe.itemOutput(output, amount)
        recipe.build()
    }

    extract('mmcr:abyss_radiance', 'mekanism_extras:radiance', 40, 20, 2048, true)
    extract('mmcr:abyss_thermonuclear', 'mekanism_extras:thermonuclear', 30, 20, 4096, true)
    extract('mmcr:abyss_shining', 'mekanism_extras:shining', 20, 20, 8192, true)
    extract('mmcr:abyss_naquadah', 'mekanism_extras:naquadah_ore', 1, 40, 16384, false)
    extract('mmcr:abyss_dimensional_gas', 'mekmm:unstable_dimensional_gas', 100, 20, 16384, true)
    extract('mmcr:abyss_spectrum', 'mekanism_extras:spectrum', 10, 40, 32768, true)
})

ServerEvents.recipes(event => {
    event.shaped('mmcr:abyss_drill_controller', ['CDC', 'DMD', 'CDC'], {
        C: 'mekanism:ultimate_control_circuit',
        D: 'mekanism:dimensional_stabilizer',
        M: 'mekanism:digital_miner'
    }).id('kubejs:drill/host_controller')
    event.shaped('mmcr:abyss_extractor_controller', ['CBC', 'BMB', 'CBC'], {
        C: 'mekanism:elite_control_circuit',
        B: 'mmcr:basic_casing',
        M: 'mmcr:module_bridge'
    }).id('kubejs:drill/extractor_controller')
})
