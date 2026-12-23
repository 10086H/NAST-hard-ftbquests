ServerEvents.recipes(event => {
    event.stonecutting('nast_mmcr_core:cupronickel_rod', 'nast_mmcr_core:cupronickel_ingot')
        .id('nast_mmcr_core:stonecutting/cupronickel_rod')
    event.stonecutting('nast_mmcr_core:fine_cupronickel_wire', 'nast_mmcr_core:cupronickel_rod')
        .id('nast_mmcr_core:stonecutting/fine_cupronickel_wire')
    event.shaped('nast_mmcr_core:cupronickel_coil_block', ['WWW', 'WCW', 'WWW'], {
        W: 'nast_mmcr_core:fine_cupronickel_wire',
        C: 'mekanism:steel_casing'
    }).id('nast_mmcr_core:cupronickel_coil_block')

    event.shaped('nast_mmcr_core:heatproof_machine_casing', [' P ', 'PCP', ' P '], {
        P: '#c:plates/invar',
        C: 'mekanism:steel_casing'
    }).id('nast_mmcr_core:crafting/heatproof_machine_casing')

    event.shaped('mmcr:primitive_blast_furnace_controller', ['BBB', 'BFB', 'BBB'], {
        B: '#c:bricks/fireclay',
        F: 'minecraft:blast_furnace'
    }).id('nast_mmcr_core:crafting/primitive_blast_furnace_controller')

    event.shaped('mmcr:electric_blast_furnace_controller', ['PPP', 'PFP', 'PPP'], {
        P: '#c:plates/invar',
        F: 'minecraft:blast_furnace'
    }).id('nast_mmcr_core:crafting/electric_blast_furnace_controller')

    event.shaped('nast_mmcr_core:high_thermal_conductivity_base', [' B ', 'BCB', ' B '], {
        B: '#c:bricks/fireclay',
        C: 'nast_mmcr_core:firebricks'
    }).id('nast_mmcr_core:crafting/high_thermal_conductivity_base')
})
