ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:crushing',
        input: { item: 'minecraft:clay_ball', count: 1 },
        output: { id: 'nast_mmcr_core:clay_dust', count: 1 }
    }).id('nast_mmcr_core:crushing/clay_dust')

    event.custom({
        type: 'mekanism:metallurgic_infusing',
        item_input: { item: 'nast_mmcr_core:clay_dust', count: 1 },
        chemical_input: { tag: 'mekanism:bio', amount: 10 },
        per_tick_usage: false,
        output: { id: 'nast_mmcr_core:fireclay_dust', count: 1 }
    }).id('nast_mmcr_core:metallurgic_infusing/fireclay_dust')
})
