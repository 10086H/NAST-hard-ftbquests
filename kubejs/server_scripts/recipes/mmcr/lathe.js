ServerEvents.recipes(event => {
    for (const metal of ['cupronickel', 'aluminum_alloy_21518', 'stainless_steel', 'deoxidized_steel']) {
        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: 'nast_mmcr_core:lathe',
            tick_time: 40,
            requirements: [
                { type: 'minecraft:item', io: 'input', item: { tag: 'c:ingots/' + metal }, count: 1 },
                { type: 'neoforge:energy', io: 'input', fe_per_tick: 128 },
                { type: 'minecraft:item', io: 'output', stack: { id: 'nast_mmcr_core:' + metal + '_rod', count: 2 } }
            ]
        }).id('nast_mmcr_core:lathe/' + metal + '_rod')
    }
})
