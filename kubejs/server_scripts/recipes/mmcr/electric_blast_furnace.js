ServerEvents.recipes(event => {
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'nast_mmcr_core:electric_blast_furnace',
        tick_time: 200,
        parallelized: false,
        requirements: [
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'mekanism:dust_iron' },
                count: 1
            },
            {
                type: 'mekanism:chemical',
                io: 'input',
                kind: 'chemical',
                id: 'mekanism:oxygen',
                amount: 576
            },
            {
                type: 'neoforge:energy',
                io: 'input',
                fe_per_tick: 2560
            },
            {
                type: 'minecraft:item',
                io: 'output',
                stack: { id: 'nast_mmcr_core:ferromanganese_ingot', count: 1 }
            }
        ]
    }).id('nast_mmcr_core:electric_blast_furnace/ferromanganese_ingot')

    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'nast_mmcr_core:electric_blast_furnace',
        tick_time: 200,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'nast_mmcr_core:fireclay_block' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 1280 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'nast_mmcr_core:aluminosilicate_bricks', count: 1 } }
        ]
    }).id('nast_mmcr_core:electric_blast_furnace/aluminosilicate_bricks')

    const alloy = (metal, ticks) => {
        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: 'nast_mmcr_core:electric_blast_furnace',
            tick_time: ticks,
            parallelized: false,
            requirements: [
                { type: 'minecraft:item', io: 'input', item: { tag: 'c:dusts/' + metal }, count: 1 },
                { type: 'neoforge:energy', io: 'input', fe_per_tick: 2560 },
                { type: 'minecraft:item', io: 'output', stack: { id: 'nast_mmcr_core:' + metal + '_ingot', count: 1 } }
            ]
        }).id('nast_mmcr_core:electric_blast_furnace/' + metal + '_ingot')
    }
    alloy('aluminum_alloy_21518', 400)
    alloy('stainless_steel', 600)
})
