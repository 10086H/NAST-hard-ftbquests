ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:crushing',
        input: { item: 'ae2:silicon', count: 1 },
        output: { id: 'nast_mmcr_core:silicon_dust', count: 1 }
    }).id('nast_mmcr_core:crushing/silicon_dust')
})
