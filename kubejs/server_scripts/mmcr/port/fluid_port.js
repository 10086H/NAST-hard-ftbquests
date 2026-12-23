ServerEvents.recipes(event => {
    // ========== 删除默认流体输入/输出端口配方 ==========
    // 输入端口
    event.remove({ output: 'mmcr:fluid_input_hatch_small' })
    event.remove({ output: 'mmcr:fluid_input_hatch' })
    event.remove({ output: 'mmcr:fluid_input_hatch_reinforced' })
    event.remove({ output: 'mmcr:fluid_input_hatch_big' })
    event.remove({ output: 'mmcr:fluid_input_hatch_huge' })
    event.remove({ output: 'mmcr:fluid_input_hatch_ludicrous' })
    event.remove({ output: 'mmcr:fluid_input_hatch_vacuum' })
    event.remove({ output: 'mmcr:extended_fluid_input_hatch_basic' })
    event.remove({ output: 'mmcr:extended_fluid_input_hatch_advanced' })
    event.remove({ output: 'mmcr:extended_fluid_input_hatch_reinforced' })
    event.remove({ output: 'mmcr:extended_fluid_input_hatch_ultimate' })

    // 输出端口（防止默认配方冲突）
    event.remove({ output: 'mmcr:fluid_output_hatch_small' })
    event.remove({ output: 'mmcr:fluid_output_hatch' })
    event.remove({ output: 'mmcr:fluid_output_hatch_reinforced' })
    event.remove({ output: 'mmcr:fluid_output_hatch_big' })
    event.remove({ output: 'mmcr:fluid_output_hatch_huge' })
    event.remove({ output: 'mmcr:fluid_output_hatch_ludicrous' })
    event.remove({ output: 'mmcr:fluid_output_hatch_vacuum' })
    event.remove({ output: 'mmcr:extended_fluid_output_hatch_basic' })
    event.remove({ output: 'mmcr:extended_fluid_output_hatch_advanced' })
    event.remove({ output: 'mmcr:extended_fluid_output_hatch_reinforced' })
    event.remove({ output: 'mmcr:extended_fluid_output_hatch_ultimate' })

    // ========== 自定义流体输入端口配方 ==========
    event.shaped(Item.of('mmcr:fluid_input_hatch_small', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'minecraft:copper_ingot'
    });

    event.shaped(Item.of('mmcr:fluid_input_hatch', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'minecraft:iron_ingot'
    });

    event.shaped(Item.of('mmcr:fluid_input_hatch_reinforced', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'mmcr:modularium'
    });

    event.shaped(Item.of('mmcr:fluid_input_hatch_big', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'minecraft:gold_ingot'
    });

    event.shaped(Item.of('mmcr:fluid_input_hatch_huge', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'mekanism:ingot_steel'
    });

    event.shaped(Item.of('mmcr:fluid_input_hatch_ludicrous', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'minecraft:diamond'
    });

    event.shaped(Item.of('mmcr:fluid_input_hatch_vacuum', 1), [
        ' A ',
        'BCB',
        'DBD'
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'minecraft:diamond_block'
    });

    event.shaped(Item.of('mmcr:extended_fluid_input_hatch_basic', 1), [
        'AB ',
        '   ',
        '   '
    ], {
        A: 'mekanism_extras:absolute_fluid_tank',
        B: 'mmcr:fluid_input_hatch_big'
    });

    event.shaped(Item.of('mmcr:extended_fluid_input_hatch_advanced', 1), [
        'AB ',
        '   ',
        '   '
    ], {
        A: 'mekanism_extras:supreme_fluid_tank',
        B: 'mmcr:fluid_input_hatch_huge'
    });

    event.shaped(Item.of('mmcr:extended_fluid_input_hatch_reinforced', 1), [
        'AB ',
        '   ',
        '   '
    ], {
        A: 'mekanism_extras:cosmic_fluid_tank',
        B: 'mmcr:fluid_input_hatch_ludicrous'
    });

    event.shaped(Item.of('mmcr:extended_fluid_input_hatch_ultimate', 1), [
        'AB ',
        '   ',
        '   '
    ], {
        A: 'mekanism_extras:infinite_fluid_tank',
        B: 'mmcr:fluid_input_hatch_vacuum'
    });

    // ========== 新增流体输出端口配方（第一行与第三行调换） ==========
    event.shaped(Item.of('mmcr:fluid_output_hatch_small', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'minecraft:copper_ingot'
    });

    event.shaped(Item.of('mmcr:fluid_output_hatch', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'minecraft:iron_ingot'
    });

    event.shaped(Item.of('mmcr:fluid_output_hatch_reinforced', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'mmcr:modularium'
    });

    event.shaped(Item.of('mmcr:fluid_output_hatch_big', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'minecraft:gold_ingot'
    });

    event.shaped(Item.of('mmcr:fluid_output_hatch_huge', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'mekanism:ingot_steel'
    });

    event.shaped(Item.of('mmcr:fluid_output_hatch_ludicrous', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'minecraft:diamond'
    });

    event.shaped(Item.of('mmcr:fluid_output_hatch_vacuum', 1), [
        'DBD',
        'BCB',
        ' A '
    ], {
        A: 'minecraft:hopper',
        B: 'minecraft:bucket',
        C: 'mmcr:basic_casing',
        D: 'minecraft:diamond_block'
    });

    // 扩展输出端口：原第一行 'AB ' 调换到第三行
    event.shaped(Item.of('mmcr:extended_fluid_output_hatch_basic', 1), [
        '   ',
        '   ',
        'AB '
    ], {
        A: 'mekanism_extras:absolute_fluid_tank',
        B: 'mmcr:fluid_output_hatch_big'
    });

    event.shaped(Item.of('mmcr:extended_fluid_output_hatch_advanced', 1), [
        '   ',
        '   ',
        'AB '
    ], {
        A: 'mekanism_extras:supreme_fluid_tank',
        B: 'mmcr:fluid_output_hatch_huge'
    });

    event.shaped(Item.of('mmcr:extended_fluid_output_hatch_reinforced', 1), [
        '   ',
        '   ',
        'AB '
    ], {
        A: 'mekanism_extras:cosmic_fluid_tank',
        B: 'mmcr:fluid_output_hatch_ludicrous'
    });

    event.shaped(Item.of('mmcr:extended_fluid_output_hatch_ultimate', 1), [
        '   ',
        '   ',
        'AB '
    ], {
        A: 'mekanism_extras:infinite_fluid_tank',
        B: 'mmcr:fluid_output_hatch_vacuum'
    });
});
