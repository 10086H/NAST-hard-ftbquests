ServerEvents.recipes(event => {
    const hull = 'nast_mmcr_core:ferromanganese_hull'
    const casing = 'nast_mmcr_core:ferromanganese_machine_casing'
    const pipes = 'nast_mmcr_core:ferromanganese_pipe_casing'
    const coil = 'nast_mmcr_core:cupronickel_coil_block'
    const foil = '#c:foils/ferromanganese'

    // 中心放 MEK 单机，左右放功能件，下方放对应的机壳、管道或线圈。
    const controller = (name, machine, side, base) => {
        event.shaped('mmcr:' + name + '_controller', [
            'PCP',
            'SMS',
            'IBI'
        ], {
            P: '#c:plates/ferromanganese',
            C: '#c:circuits/advanced',
            S: side,
            M: 'mekanism:' + machine,
            I: '#c:ingots/ferromanganese',
            B: base
        }).id('nast_mmcr_core:crafting/' + name + '_controller')
    }

    // 锰铁合金板可以先用高炉烧制，白铜杆可以先用切石机加工。
    controller('rolling_mill', 'osmium_compressor', 'minecraft:piston', hull)
    controller('lathe', 'precision_sawmill', '#c:rods/cupronickel', hull)
    controller('mixer', 'metallurgic_infuser', '#c:rods/cupronickel', casing)

    // 这两台用辊压机加工的锰铁合金箔。
    controller('centrifuge', 'electrolytic_separator', foil, casing)
    controller('assembler', 'formulaic_assemblicator', foil, casing)

    controller('distillation_tower', 'rotary_condensentrator', 'mekanism:basic_mechanical_pipe', pipes)
    controller('autoclave', 'pressurized_reaction_chamber', 'mekanism:advanced_mechanical_pipe', pipes)
    controller('liquefaction_furnace', 'resistive_heater', 'mekanism:basic_fluid_tank', coil)
    controller('pyrolyse_oven', 'energized_smelter', '#c:bricks/fireclay', coil)
    controller('reaction_furnace', 'chemical_infuser', 'mekanism:basic_pressurized_tube', coil)
})
