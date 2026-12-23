ServerEvents.recipes(event => {
    const core = 'nast_mmcr_core:'
    const rotary = (fluid, chemical) => {
        event.custom({
            type: 'mekanism:rotary',
            fluid_input: { tag: 'c:' + fluid, amount: 1 },
            chemical_output: { id: core + chemical, amount: 1 },
            chemical_input: { chemical: core + chemical, amount: 1 },
            fluid_output: { id: core + fluid, amount: 1 }
        }).id(core + 'rotary/' + fluid)
    }
    rotary('air', 'air')
    rotary('nitrogen', 'nitrogen')
    rotary('iridium_rich_solution', 'iridium_rich')
    rotary('ruthenium_rich_solution', 'ruthenium_rich')

    event.custom({
        type: 'mekanism:separating',
        input: { tag: 'c:air', amount: 5 },
        left_chemical_output: { id: core + 'nitrogen', amount: 4 },
        right_chemical_output: { id: 'mekanism:oxygen', amount: 1 }
    }).id(core + 'separator/air')
    event.custom({
        type: 'mekanism:separating',
        input: { tag: 'c:enriched_iridium_ruthenium_solution', amount: 2 },
        left_chemical_output: { id: core + 'iridium_rich', amount: 1 },
        right_chemical_output: { id: core + 'ruthenium_rich', amount: 1 }
    }).id(core + 'separator/enriched_iridium_ruthenium_solution')

    const infuse = (left, right, rightAmount, product) => {
        event.custom({
            type: 'mekanism:chemical_infusing',
            left_input: { chemical: left, amount: 1 },
            right_input: { chemical: right, amount: rightAmount },
            output: { id: core + product, amount: 1 }
        }).id(core + 'chemical_infusing/' + product)
    }
    infuse(core + 'nitrogen', 'mekanism:oxygen', 2, 'nitrogen_dioxide')
    infuse(core + 'nitrogen_dioxide', 'mekanism:hydrogen', 3, 'ammonia')
    infuse(core + 'nitric_acid', 'mekanism:sulfuric_acid', 1, 'aqua_regia')

    event.custom({
        type: 'mekanism:crushing',
        input: { tag: 'c:ingots/ferromanganese', count: 1 },
        output: { id: core + 'ferromanganese_dust', count: 1 }
    }).id(core + 'crushing/ferromanganese_dust')

    event.custom({
        type: 'mekanism:crushing',
        input: { tag: 'c:ingots/deoxidized_steel', count: 1 },
        output: { id: core + 'deoxidized_steel_dust', count: 1 }
    }).id(core + 'crushing/deoxidized_steel_dust')
})
