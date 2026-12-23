// NAST-049 / 050: construction parts for the Sky Crusher.
ServerEvents.recipes(event => {
    event.shaped(Item.of('gt_deco_materials:strengthen_the_base_block', 16), [
        'SOS',
        'OAO',
        'SOS'
    ], {
        S: '#c:storage_blocks/steel',
        O: 'minecraft:obsidian',
        A: 'mekanism:alloy_atomic'
    }).id('kubejs:sky/reinforced_base')

    event.shaped('mmcr:sky_crusher_controller', [
        'GPG',
        'CDC',
        'GPG'
    ], {
        G: 'justdirethings:celestigem_block',
        C: 'mekanism:ultimate_control_circuit',
        P: 'mekanism:pellet_antimatter',
        D: 'mekanism:dimensional_stabilizer'
    }).id('kubejs:sky/crusher_controller')
})
