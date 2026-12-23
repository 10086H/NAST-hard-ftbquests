ServerEvents.recipes(event => {
    const plate = '#c:plates/ferromanganese'
    event.blasting('nast_mmcr_core:ferromanganese_plate', '#c:ingots/ferromanganese')
        .cookingTime(100)
        .id('nast_mmcr_core:blasting/ferromanganese_plate')

    event.shaped('nast_mmcr_core:ferromanganese_hull', ['PPP', 'P P', 'PPP'], {
        P: plate
    }).id('nast_mmcr_core:crafting/ferromanganese_hull')
    event.shaped('nast_mmcr_core:ferromanganese_machine_casing', [' P ', 'PCP', ' P '], {
        P: plate, C: 'mekanism:steel_casing'
    }).id('nast_mmcr_core:crafting/ferromanganese_machine_casing')
    event.shaped('nast_mmcr_core:ferromanganese_pipe_casing', ['PPP', 'TTT', 'PPP'], {
        P: plate, T: 'mekanism:basic_mechanical_pipe'
    }).id('nast_mmcr_core:crafting/ferromanganese_pipe_casing')
})
