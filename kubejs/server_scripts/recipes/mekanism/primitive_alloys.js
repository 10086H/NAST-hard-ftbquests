ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:chemical_conversion',
        input: { tag: 'c:dusts/nickel', count: 1 },
        output: { id: 'nast_mmcr_core:nickel', amount: 10 }
    }).id('nast_mmcr_core:chemical_conversion/nickel_from_dust')

    const infuse = (itemTag, chemicalTag, output) => {
        event.custom({
            type: 'mekanism:metallurgic_infusing',
            item_input: { tag: itemTag, count: 1 },
            chemical_input: { tag: chemicalTag, amount: 10 },
            per_tick_usage: false,
            output: { id: 'nast_mmcr_core:' + output, count: 1 }
        }).id('nast_mmcr_core:metallurgic_infusing/' + output)
    }

    infuse('c:dusts/nickel', 'mekanism:gold', 'invar_mixture_dust')
    infuse('c:ingots/copper', 'nast_mmcr_core:nickel', 'cupronickel_mixture')
})
