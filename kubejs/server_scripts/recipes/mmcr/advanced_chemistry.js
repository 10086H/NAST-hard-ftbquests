ServerEvents.recipes(event => {
    const core = 'nast_mmcr_core:'
    const item = (name, count) => ({
        type: 'minecraft:item', io: 'input', count: count,
        item: name.startsWith('#') ? { tag: name.substring(1) } : { item: name }
    })
    const product = (name, count) => ({
        type: 'minecraft:item', io: 'output', stack: { id: core + name, count: count }
    })
    const fluid = (tag, amount) => ({
        type: 'minecraft:fluid', io: 'input', fluid: { tag: tag }, amount: amount
    })
    const solution = (name, amount) => ({
        type: 'minecraft:fluid', io: 'output', stack: { id: core + name, amount: amount }
    })
    const chemical = (id, amount) => ({
        type: 'mekanism:chemical', io: 'input', kind: 'chemical', id: id, amount: amount
    })
    const chemicalOutput = (name, amount) => ({
        type: 'mekanism:chemical', io: 'output', kind: 'chemical', id: core + name, amount: amount
    })
    const power = rate => ({ type: 'neoforge:energy', io: 'input', fe_per_tick: rate })
    const process = (machine, name, ticks, requirements, priority) => {
        event.custom({
            type: 'mmcr:machine_recipe', recipe_pool: core + machine,
            tick_time: ticks, requirements: requirements, priority: priority || 0
        }).id(core + machine + '/' + name)
    }
    const reactor = (name, ticks, requirements) => process('large_chemical_reactor', name, ticks, requirements)

    reactor('nitric_acid', 120, [
        chemical('mekanism:oxygen', 100), fluid('minecraft:water', 200), chemical(core + 'nitrogen_dioxide', 400),
        power(512), chemicalOutput('nitric_acid', 400)
    ])
    reactor('sodium_hydroxide_dust', 80, [
        chemical('mekanism:sodium', 100), fluid('minecraft:water', 100),
        power(256), product('sodium_hydroxide_dust', 1)
    ])

    // 锰铁浸出与还原
    reactor('acidic_ferromanganese_solution', 120, [
        item('#nast_mmcr_core:ferromanganese_feedstock', 1), chemical('mekanism:sulfuric_acid', 250),
        power(512), solution('acidic_ferromanganese_solution', 500)
    ])
    reactor('ammonium_sulfate_leachate', 160, [
        fluid('c:acidic_ferromanganese_solution', 500), chemical(core + 'ammonia', 250),
        power(512), solution('ammonium_sulfate_leachate', 250), solution('iron_sulfate_solution', 250)
    ])
    process('mixer', 'manganese_dioxide_dust', 100, [
        fluid('c:ammonium_sulfate_leachate', 250), fluid('c:oxygen', 100),
        power(256), product('manganese_dioxide_dust', 1)
    ])
    process('reaction_furnace', 'manganese_dust', 200, [
        item('#c:dusts/manganese_dioxide', 3), item('#c:dusts/aluminum', 4),
        power(1024), product('aluminum_oxide_dust', 2), product('manganese_dust', 3)
    ])

    // 陨石浸取和固液分离
    process('mixer', 'meteorite_extract', 120, [
        item('ae2:sky_dust', 4), chemical(core + 'aqua_regia', 250),
        power(256), solution('meteorite_extract', 1000)
    ])
    process('pyrolyse_oven', 'meteorite_sludge', 160, [
        fluid('c:meteorite_extract', 1000), power(512), product('meteorite_sludge', 1)
    ])
    process('mixer', 'turbid_meteorite_solution', 120, [
        item(core + 'meteorite_sludge', 1), chemical('mekanism:hydrofluoric_acid', 250),
        power(256), solution('turbid_meteorite_solution', 1000)
    ])
    process('centrifuge', 'clear_meteorite_solution', 200, [
        fluid('c:turbid_meteorite_solution', 1000), power(512),
        solution('clear_meteorite_solution', 750), product('meteorite_precipitate', 1)
    ])

    // MMCR 按 priority 升序选方：四氟乙烯优先，其次加水热解，最后才是干热解。
    const pyrolyse = (name, fuel, ticks, amount) => {
        process('pyrolyse_oven', 'carbon_monoxide_from_' + name, ticks, [
            item(fuel, 1), fluid('minecraft:water', amount), power(256), chemicalOutput('carbon_monoxide', amount)
        ], 1)
        process('pyrolyse_oven', 'carbon_dioxide_from_' + name, ticks, [
            item(fuel, 1), power(256), chemicalOutput('carbon_dioxide', amount)
        ], 2)
    }
    pyrolyse('logs', '#minecraft:logs', 160, 100)
    pyrolyse('coal', 'minecraft:coal', 240, 200)

    // 清液提铂，沉淀物提铱和钌
    reactor('platinum_carbonate_complex_dust', 200, [
        fluid('c:clear_meteorite_solution', 750), chemical(core + 'carbon_dioxide', 200),
        item('#c:dusts/sodium_hydroxide', 1), power(1024), product('platinum_carbonate_complex_dust', 1)
    ])
    process('mixer', 'platinum_carbonate_solution', 100, [
        item('#c:dusts/platinum_carbonate_complex', 1), fluid('minecraft:water', 500),
        power(256), solution('platinum_carbonate_solution', 500)
    ])
    reactor('enriched_iridium_ruthenium_solution', 200, [
        item(core + 'meteorite_precipitate', 1), chemical('mekanism:sulfuric_acid', 500),
        power(1024), solution('enriched_iridium_ruthenium_solution', 1000)
    ])
    const dry = (source, metal) => {
        process('autoclave', metal + '_dust', 240, [
            fluid('c:' + source, 500), { type: 'mekanism:temperature', io: 'input', value: 2400 },
            product(metal + '_dust', 1)
        ])
    }
    dry('platinum_carbonate_solution', 'platinum')
    dry('iridium_rich_solution', 'iridium')
    dry('ruthenium_rich_solution', 'ruthenium')

    process('mixer', 'aluminum_alloy_21518_dust', 160, [
        item('#c:dusts/aluminum', 9), item('#c:dusts/manganese', 1),
        power(512), product('aluminum_alloy_21518_dust', 3)
    ])
    process('mixer', 'stainless_steel_dust', 240, [
        item('#c:dusts/aluminum', 9), item('#c:dusts/iron', 6), item('#c:dusts/steel', 7),
        fluid('c:nitrogen', 1000), power(512), product('stainless_steel_dust', 4)
    ])
})
