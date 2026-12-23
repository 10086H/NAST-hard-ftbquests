ServerEvents.recipes(event => {
    event.remove({ output: 'useless_mod:teleport_block' })
    event.remove({ output: 'useless_mod:teleport_block_2' })
    event.remove({ output: 'useless_mod:teleport_block_3' })
    event.remove({ output: 'useless_mod:advanced_alloy_furnace_block' })
    event.remove({ output: 'useless_mod:endless_beaf_item' })
    event.remove({ output: 'useless_mod:multiblock_alloy_furnace_core' })
    event.remove({ output: 'useless_mod:ae2_gift_package' })
    //
    event.shaped('useless_mod:advanced_alloy_furnace_block', [
    'ABA',
    'BCB',
    'ABA'
], {
    A: 'mekanismsun:artificial_sun_port',
    B: 'data_energistics:data_mimetic_field',
    C: 'mekanism_extras:upgrade_creative',

    })
    event.shaped('useless_mod:teleport_block', [
    'ABA',
    'ACA',
    'ABA'
], {
    A: 'minecraft:white_concrete',
    B: 'allthemodium:allthemodium_block',
    C: 'minecraft:light_blue_concrete',
    })
    event.shaped('useless_mod:teleport_block_2', [
    'ABA',
    'CAC',
    'ABA'
], {
    A: 'minecraft:white_concrete',
    B: 'allthemodium:allthemodium_block',
    C: 'minecraft:light_blue_concrete',
    })
    event.shaped('useless_mod:teleport_block_3', [
    'ABA',
    'CCC',
    'ABA'
], {
    A: 'minecraft:white_concrete',
    B: 'allthemodium:allthemodium_block',
    C: 'minecraft:light_blue_concrete',
    })
    event.shaped('useless_mod:endless_beaf_item', [
    ' A ',
], {
    A: 'useless_mod:useful_ingot',
    })

    event.shaped('useless_mod:multiblock_alloy_furnace_core', [
    'ABC',
    'BDB',
    'CBA'
], {
    A: 'ae2lt:tianshu_overload_main_core',
    B: 'useless_mod:advanced_alloy_furnace_block',
    C: 'ae2lt:matter_warping_matrix_overload_main_core',
    D: 'useless_mod:useful_ingot',
    })







    
});
