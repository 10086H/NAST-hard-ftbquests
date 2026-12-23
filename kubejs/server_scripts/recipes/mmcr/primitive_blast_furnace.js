ServerEvents.recipes(event => {
    const smelt = (input, output, mode, base, ticks, power) => {
        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: 'nast_mmcr_core:primitive_blast_furnace',
            tick_time: ticks,
            parallelized: mode === 'electric',
            requirements: [
                {
                    type: 'mmcr:level',
                    io: 'input',
                    level_type: 'nast_mmcr_core:primitive_blast_furnace_base',
                    level: 'nast_mmcr_core:' + base
                },
                { type: 'minecraft:item', io: 'input', item: { item: 'nast_mmcr_core:' + input }, count: 1 },
                { type: 'minecraft:item', io: 'output', stack: { id: 'nast_mmcr_core:' + output, count: 1 } },
                power
            ]
        }).id('nast_mmcr_core:primitive_blast_furnace/' + output + '/' + mode)
    }

    const smeltBothModes = (input, output) => {
        smelt(input, output, 'thermal', 'high_thermal_conductivity_base', 300, {
            type: 'mekanism:temperature', io: 'input', value: 1500
        })
        smelt(input, output, 'electric', 'electrical_conduction_base', 160, {
            type: 'neoforge:energy', io: 'input', fe_per_tick: 1280
        })
    }

    smeltBothModes('invar_mixture_dust', 'invar_ingot')
    smeltBothModes('cupronickel_mixture', 'cupronickel_ingot')
    smeltBothModes('high_thermal_conductivity_base', 'electrical_conduction_base')
})
