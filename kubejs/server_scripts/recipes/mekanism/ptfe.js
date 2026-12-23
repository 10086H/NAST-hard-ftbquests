ServerEvents.recipes(event => {
    const core = 'nast_mmcr_core:'
    const rotary = name => {
        const id = core + name
        event.custom({
            type: 'mekanism:rotary',
            fluid_input: { tag: 'c:' + name, amount: 1 },
            chemical_output: { id: id, amount: 1 },
            chemical_input: { chemical: id, amount: 1 },
            fluid_output: { id: id, amount: 1 }
        }).id(core + 'rotary/' + name)
    }

    rotary('kerosene')
    rotary('hydrogenated_kerosene')
    rotary('ptfe')

    const infuse = (left, right, rightAmount, product) => {
        event.custom({
            type: 'mekanism:chemical_infusing',
            left_input: { chemical: left, amount: 1 },
            right_input: { chemical: right, amount: rightAmount },
            output: { id: core + product, amount: 1 }
        }).id(core + 'chemical_infusing/' + product)
    }

    infuse(core + 'kerosene', 'mekanism:hydrogen', 1, 'hydrogenated_kerosene')
    infuse('mekanism:ethene', 'mekanism:chlorine', 2, 'tetrachloroethane')

    event.custom({
        type: 'mekanism:crystallizing',
        input: { chemical: core + 'ptfe', amount: 144 },
        output: { id: core + 'ptfe_ingot', count: 1 }
    }).id(core + 'crystallizing/ptfe_ingot')
})
