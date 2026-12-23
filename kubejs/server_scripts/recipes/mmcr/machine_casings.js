ServerEvents.recipes(event => {
    const core = 'nast_mmcr_core:'
    const item = (name, count) => ({
        type: 'minecraft:item', io: 'input', count: count,
        item: name.startsWith('#') ? { tag: name.substring(1) } : { item: name }
    })
    const gas = name => ({
        type: 'mekanism:chemical', io: 'input', kind: 'chemical', id: 'mekanism:' + name, amount: 100
    })
    const process = (machine, name, ticks, power, inputs) => {
        event.custom({
            type: 'mmcr:machine_recipe', recipe_pool: core + machine, tick_time: ticks,
            requirements: inputs.concat([
                { type: 'neoforge:energy', io: 'input', fe_per_tick: power },
                { type: 'minecraft:item', io: 'output', stack: { id: core + name, count: 1 } }
            ])
        }).id(core + machine + '/' + name)
    }

    process('reaction_furnace', 'tempered_glass', 200, 512, [item('minecraft:glass', 1), gas('oxygen')])
    process('reaction_furnace', 'deoxidized_steel_ingot', 200, 512, [item('#c:ingots/steel', 1), gas('hydrogen')])

    for (const metal of ['aluminum_alloy_21518', 'deoxidized_steel', 'stainless_steel']) {
        let assemble = (part, ticks, inputs) => process('assembler', metal + '_' + part, ticks, 256, inputs)
        let rods = count => item('#c:rods/' + metal, count)
        let foils = count => item('#c:foils/' + metal, count)
        let plates = item('#c:plates/' + metal, 4)
        let frame = item('#c:frames/' + metal, 1)
        assemble('frame', 200, [rods(4)])
        assemble('machine_casing', 200, [frame, plates])
        assemble('hull', 200, [frame, foils(8)])
        assemble('pipe_casing', 300, [frame, plates, item('mekanism:basic_mechanical_pipe', 2)])
        assemble('gearbox_casing', 300, [frame, plates, rods(4)])
        assemble('turbine_casing', 300, [frame, plates, foils(4), rods(2)])
    }
})
