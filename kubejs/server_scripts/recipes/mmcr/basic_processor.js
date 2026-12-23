ServerEvents.recipes(event => {
    const core = 'nast_mmcr_core:'
    const item = (id, count) => ({
        type: 'minecraft:item', io: 'input', count: count,
        item: id.startsWith('#') ? { tag: id.substring(1) } : { item: id }
    })
    const product = (id, count) => ({
        type: 'minecraft:item', io: 'output', stack: { id: core + id, count: count }
    })
    const fluid = (tag, amount) => ({ type: 'minecraft:fluid', io: 'input', fluid: { tag: tag }, amount: amount })
    const gas = (name, amount) => ({
        type: 'mekanism:chemical', io: 'input', kind: 'chemical', id: 'mekanism:' + name, amount: amount
    })
    const power = rate => ({ type: 'neoforge:energy', io: 'input', fe_per_tick: rate })
    const process = (machine, name, ticks, requirements) => {
        event.custom({
            type: 'mmcr:machine_recipe', recipe_pool: core + machine,
            tick_time: ticks, requirements: requirements
        }).id(core + machine + '/' + name)
    }

    process('mixer', 'silicon_seed', 100, [
        item('#c:dusts/silicon', 1), item('#c:sands', 1), power(256), product('silicon_seed', 48)
    ])
    process('rolling_mill', 'silicon_clump', 200, [
        item(core + 'silicon_seed', 64), power(128), product('silicon_clump', 1)
    ])
    process('crystallization_chamber', 'silicon_boule', 1600, [
        item(core + 'silicon_clump', 1), fluid('minecraft:water', 16000),
        { type: 'mekanism:temperature', io: 'input', value: 4600 }, product('silicon_boule', 1)
    ])
    process('cutter', 'silicon_wafer', 200, [
        item(core + 'silicon_boule', 1), fluid('minecraft:water', 1000), power(512), product('silicon_wafer', 4)
    ])
    const engrave = (press, chip) => {
        const template = item('ae2:' + press + '_processor_press', 1)
        template.consume_chance = 0
        process('laser_engraver', chip, 200, [item(core + 'silicon_wafer', 1), template, power(512), product(chip, 1)])
    }
    engrave('logic', 'nand_chip')
    engrave('calculation', 'nor_chip')
    engrave('engineering', 'nano_cpu_chip')

    process('wiremill', 'fine_copper_wire', 40, [
        item('#c:ingots/copper', 1), power(128), product('fine_copper_wire', 8)
    ])
    const liquid = name => ({
        type: 'minecraft:fluid', io: 'output', stack: { id: core + name, amount: 1000 }
    })
    process('large_chemical_reactor', 'glue', 200, [
        fluid('minecraft:water', 1000), item('mekanism:bio_fuel', 4), gas('ethene', 500), power(512), liquid('glue')
    ])
    process('large_chemical_reactor', 'ethylene_glycol', 300, [
        fluid('minecraft:water', 1000), gas('ethene', 1000), gas('oxygen', 500), power(512), liquid('ethylene_glycol')
    ])

    process('assembler', 'resistor', 300, [
        item('minecraft:paper', 16), item('#c:dusts/coal', 12), item('#c:fine_wires/copper', 32),
        fluid('c:glue', 1000), power(256), product('resistor', 16)
    ])
    process('assembler', 'capacitor', 300, [
        item('#c:foils/aluminum', 16), item('minecraft:paper', 8), fluid('c:ethylene_glycol', 1000),
        power(256), product('capacitor', 16)
    ])
    process('assembler', 'transistor', 200, [
        item(core + 'nand_chip', 1), item('#c:fine_wires/copper', 8), item('ae2:logic_processor', 1),
        fluid('c:glue', 250), power(256), product('transistor', 4)
    ])
    process('assembler', 'inductor', 200, [
        item(core + 'nor_chip', 1), item('#c:foils/aluminum', 4), item('#c:fine_wires/cupronickel', 4),
        power(256), product('inductor', 4)
    ])
    process('assembler', 'diode', 200, [
        item(core + 'nano_cpu_chip', 1), item('ae2:engineering_processor', 1), item('#c:fine_wires/cupronickel', 4),
        power(256), product('diode', 4)
    ])
    process('circuit_assembler', 'basic_processor', 400, [
        item(core + 'resistor', 4), item(core + 'capacitor', 4), item(core + 'transistor', 2),
        item(core + 'inductor', 2), item(core + 'diode', 2), power(1024), product('basic_processor', 1)
    ])
})
