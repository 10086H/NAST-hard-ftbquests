ServerEvents.recipes(event => {
    const roll = (tag, product, count) => {
        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: 'nast_mmcr_core:rolling_mill',
            tick_time: 40,
            requirements: [
                { type: 'minecraft:item', io: 'input', item: { tag: tag }, count: 1 },
                { type: 'neoforge:energy', io: 'input', fe_per_tick: 128 },
                { type: 'minecraft:item', io: 'output', stack: { id: 'nast_mmcr_core:' + product, count: count } }
            ]
        }).id('nast_mmcr_core:rolling_mill/' + product)
    }

    for (const metal of ['invar', 'ferromanganese', 'ptfe', 'aluminum', 'aluminum_alloy_21518', 'stainless_steel', 'deoxidized_steel']) {
        roll('c:ingots/' + metal, metal + '_plate', 1)
        roll('c:plates/' + metal, metal + '_foil', 4)
    }
})
