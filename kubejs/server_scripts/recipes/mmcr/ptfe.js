ServerEvents.recipes(event => {
    const core = 'nast_mmcr_core:'
    const ingredient = name => name.startsWith('#') ? { tag: name.substring(1) } : { item: name }
    const item = (name, count) => ({
        type: 'minecraft:item', io: 'input', item: ingredient(name), count: count
    })
    const product = (id, count) => ({
        type: 'minecraft:item', io: 'output', stack: { id: id, count: count }
    })
    const chemical = (io, id, amount) => ({
        type: 'mekanism:chemical', io: io, kind: 'chemical', id: id, amount: amount
    })
    const input = (id, amount) => chemical('input', id, amount)
    const output = (name, amount) => chemical('output', core + name, amount)
    const power = rate => ({ type: 'neoforge:energy', io: 'input', fe_per_tick: rate })
    const process = (machine, name, ticks, requirements) => {
        event.custom({
            type: 'mmcr:machine_recipe', recipe_pool: core + machine,
            tick_time: ticks, requirements: requirements
        }).id(core + machine + '/' + name)
    }

    process('mixer', 'fireclay_dust', 80, [
        item('#c:dusts/clay', 1), item('minecraft:dirt', 1), item('#c:gravels', 1), item('#c:sands', 1),
        power(128), product(core + 'fireclay_dust', 4)
    ])

    process('mixer', 'hydrochloric_acid', 60, [
        input('mekanism:hydrogen', 100), input('mekanism:chlorine', 100),
        power(128), output('hydrochloric_acid', 200)
    ])
    process('mixer', 'iron_iii_chloride_dust', 80, [
        item('#c:dusts/iron', 1), input(core + 'hydrochloric_acid', 200),
        power(128), product(core + 'iron_iii_chloride_dust', 1)
    ])
    process('pyrolyse_oven', 'anhydrous_hydrofluoric_acid', 120, [
        input('mekanism:hydrofluoric_acid', 200),
        power(256), output('anhydrous_hydrofluoric_acid', 200)
    ])

    // 催化剂必须在输入总线内，配方完成后保留。
    const catalyst = item('#c:dusts/iron_iii_chloride', 1)
    catalyst.consume_chance = 0
    process('mixer', 'chlorodifluoromethane', 100, [
        catalyst, input(core + 'anhydrous_hydrofluoric_acid', 200), input(core + 'tetrachloroethane', 200),
        power(256), output('chlorodifluoromethane', 200)
    ])
    process('pyrolyse_oven', 'tetrafluoroethylene_from_logs', 160, [
        item('#minecraft:logs', 1), input(core + 'chlorodifluoromethane', 200),
        power(256), output('tetrafluoroethylene', 100)
    ])
    process('pyrolyse_oven', 'tetrafluoroethylene_from_coal', 240, [
        item('minecraft:coal', 1), input(core + 'chlorodifluoromethane', 400),
        power(256), output('tetrafluoroethylene', 200)
    ])

    process('autoclave', 'ptfe_dust', 200, [
        { type: 'minecraft:fluid', io: 'input', fluid: { tag: 'minecraft:water' }, amount: 1000 },
        input(core + 'tetrafluoroethylene', 100),
        { type: 'mekanism:temperature', io: 'input', value: 2400 },
        product(core + 'ptfe_dust', 1)
    ])
    process('liquefaction_furnace', 'ptfe', 100, [
        item('#c:dusts/ptfe', 1), power(256),
        { type: 'minecraft:fluid', io: 'output', stack: { id: core + 'ptfe', amount: 144 } }
    ])

    process('assembler', 'ptfe_pipe_casing', 100, [
        item('#c:foils/ptfe', 4), item('mekanism:advanced_mechanical_pipe', 1),
        power(256), product(core + 'ptfe_pipe_casing', 1)
    ])
    process('assembler', 'inert_machine_casing', 100, [
        item('#c:foils/ptfe', 4), item(core + 'aluminosilicate_bricks', 1),
        power(256), product(core + 'inert_machine_casing', 1)
    ])
    process('assembler', 'large_chemical_reactor_controller', 400, [
        item('mekanism:chemical_dissolution_chamber', 1), item('mekanism:chemical_infuser', 1),
        item('#c:foils/ptfe', 8), item('#c:plates/ptfe', 4),
        power(512), product('mmcr:large_chemical_reactor_controller', 1)
    ])
})
