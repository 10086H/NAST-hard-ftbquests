ServerEvents.recipes(event => {
    event.smelting('nast_mmcr_core:firebrick', 'nast_mmcr_core:fireclay_dust')
        .cookingTime(400)
        .id('nast_mmcr_core:smelting/firebrick')

    event.shaped('nast_mmcr_core:firebricks', [
        'BB',
        'BB'
    ], { B: 'nast_mmcr_core:firebrick' }).id('nast_mmcr_core:crafting/firebricks')

    event.stonecutting('nast_mmcr_core:firebrick_combustion_chamber', 'nast_mmcr_core:firebricks')
        .id('nast_mmcr_core:stonecutting/firebrick_combustion_chamber')

    event.shaped('nast_mmcr_core:fireclay_block', ['DD', 'DD'], {
        D: '#c:dusts/fireclay'
    }).id('nast_mmcr_core:crafting/fireclay_block')
})
