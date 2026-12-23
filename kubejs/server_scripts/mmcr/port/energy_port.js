ServerEvents.recipes(event => {
    // ========== 删除默认能量输入/输出端口配方 ==========
    // 能量输入端口
    event.remove({ output: 'mmcr:energy_input_hatch_small' })
    event.remove({ output: 'mmcr:energy_input_hatch' })
    event.remove({ output: 'mmcr:energy_input_hatch_reinforced' })
    event.remove({ output: 'mmcr:energy_input_hatch_big' })
    event.remove({ output: 'mmcr:energy_input_hatch_huge' })
    event.remove({ output: 'mmcr:energy_input_hatch_ludicrous' })
    event.remove({ output: 'mmcr:energy_input_hatch_ultimate' })
    event.remove({ output: 'mmcr:extended_energy_input_hatch_reinforced' })
    event.remove({ output: 'mmcr:extended_energy_input_hatch_ultimate' })

    // 能量输出端口（防止默认配方冲突）
    event.remove({ output: 'mmcr:energy_output_hatch_small' })
    event.remove({ output: 'mmcr:energy_output_hatch' })
    event.remove({ output: 'mmcr:energy_output_hatch_reinforced' })
    event.remove({ output: 'mmcr:energy_output_hatch_big' })
    event.remove({ output: 'mmcr:energy_output_hatch_huge' })
    event.remove({ output: 'mmcr:energy_output_hatch_ludicrous' })
    event.remove({ output: 'mmcr:energy_output_hatch_ultimate' })
    event.remove({ output: 'mmcr:extended_energy_output_hatch_reinforced' })
    event.remove({ output: 'mmcr:extended_energy_output_hatch_ultimate' })

    // ========== 自定义能量输入端口配方（保留原有） ==========
    event.shaped(Item.of('mmcr:energy_input_hatch_small', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio:conductive_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:energy_input_hatch', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio:energetic_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:energy_input_hatch_reinforced', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio:vibrant_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:energy_input_hatch_big', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio_evolution:crystalline_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:energy_input_hatch_huge', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio_evolution:crystalline_pink_slime_ingot'
    });

    event.shaped(Item.of('mmcr:energy_input_hatch_ludicrous', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio_evolution:melodic_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:energy_input_hatch_ultimate', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio_evolution:stellar_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:extended_energy_input_hatch_reinforced', 1), [
        'AB ',
        '   ',
        '   '
    ], {
        A: 'mekanism:basic_induction_cell',
        B: 'mmcr:energy_input_hatch_ultimate'
    });

    event.shaped(Item.of('mmcr:extended_energy_input_hatch_ultimate', 1), [
        'AB ',
        '   ',
        '   '
    ], {
        A: 'mekanism_extras:infinite_induction_cell',
        B: 'mmcr:extended_energy_input_hatch_reinforced'
    });

    // ========== 新增能量输出端口配方（第一行与第三行调换） ==========
    event.shaped(Item.of('mmcr:energy_output_hatch_small', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio:conductive_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:energy_output_hatch', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio:energetic_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:energy_output_hatch_reinforced', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio:vibrant_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:energy_output_hatch_big', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio_evolution:crystalline_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:energy_output_hatch_huge', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio_evolution:crystalline_pink_slime_ingot'
    });

    event.shaped(Item.of('mmcr:energy_output_hatch_ludicrous', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio_evolution:melodic_alloy_ingot'
    });

    event.shaped(Item.of('mmcr:energy_output_hatch_ultimate', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:repeater',
        B: 'minecraft:redstone_block',
        C: 'mmcr:basic_casing',
        D: 'enderio_evolution:stellar_alloy_ingot'
    });

    // 扩展能量输出端口：原第一行 'AB ' 调换到第三行
    event.shaped(Item.of('mmcr:extended_energy_output_hatch_reinforced', 1), [
        '   ',
        '   ',
        'AB '
    ], {
        A: 'mekanism:basic_induction_cell',
        B: 'mmcr:energy_output_hatch_ultimate'
    });

    event.shaped(Item.of('mmcr:extended_energy_output_hatch_ultimate', 1), [
        '   ',
        '   ',
        'AB '
    ], {
        A: 'mekanism_extras:infinite_induction_cell',
        B: 'mmcr:extended_energy_output_hatch_reinforced'
    });
});
