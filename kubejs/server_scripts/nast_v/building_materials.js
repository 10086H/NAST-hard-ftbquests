// V07-D · 高级建材组装机。编号沿用审批表，D24、D27、D38、D39 留档。
MMCREvents.server(event => {
    function assemble(output, count, ticks, power, a, na, b, nb, c, nc) {
        new MachineRecipeBuilderJS('mmcr:nast_v/building/' + output)
            .recipePool('treeoflight:advanced_materials')
            .tickTime(ticks)
            .parallelized(true)
            .maxThreads(1)
            .itemInput(a, na)
            .itemInput(b, nb)
            .itemInput(c, nc)
            .itemOutput('gt_deco_materials:' + output, count)
            .energyPerTick(power)
            .build()
    }

    // D01 · 超能机械方块
    assemble('hyper_mechanical_casing', 32, 40, 1000000,
        'mekanism:ingot_steel', 32,
        'mmcr:basic_casing', 8,
        'mekanism:alloy_reinforced', 2)

    // D02 · 承重结构钢机械方块
    assemble('load_bearing_structural_steel_casing', 16, 20, 1000000,
        'mekanism:ingot_steel', 32,
        'minecraft:iron_ingot', 8,
        'modern_industrialization:carbon_plate', 2)

    // D03 · 散热片
    assemble('heat_vent', 8, 20, 1000000,
        'minecraft:copper_ingot', 8,
        'alltheores:aluminum_ingot', 8,
        'minecraft:iron_bars', 2)

    // D04 · 黑色橡胶混凝土
    assemble('black_studs', 4, 20, 1000000,
        'minecraft:iron_ingot', 4,
        'industrialforegoing:plastic', 2,
        'minecraft:black_dye', 1)

    // D05 · 太空电梯内部支撑结构
    assemble('space_elevator_internal_support', 8, 40, 1000000,
        'mekanism:ingot_steel', 16,
        'modern_industrialization:carbon_plate', 4,
        'mekanism:alloy_reinforced', 2)

    // D06 · 真空室观察玻璃
    assemble('vacuum_chamber_observation_glass', 4, 40, 1000000,
        'ae2:quartz_glass', 4,
        'mekanism:structural_glass', 2,
        'mekanism:hdpe_sheet', 1)

    // D07 · 极限引擎进气机械方块
    assemble('extreme_engine_intake_casing', 4, 40, 1000000,
        'alltheores:aluminum_ingot', 8,
        'minecraft:iron_bars', 4,
        'minecraft:piston', 1)

    // D08 · 黄色路障方块A
    assemble('yellow_stripes_block_a', 4, 20, 1000000,
        'minecraft:iron_ingot', 4,
        'minecraft:yellow_dye', 1,
        'minecraft:black_dye', 1)

    // D09 · 黄色路障方块B
    assemble('yellow_stripes_block_b', 4, 20, 1000000,
        'alltheores:aluminum_ingot', 4,
        'minecraft:yellow_dye', 1,
        'minecraft:black_dye', 1)

    // D10 · 运行控制方块 MK I
    assemble('machining_control_casing_mk1', 16, 40, 1000000,
        'mekanism:ingot_steel', 16,
        'mekanism:basic_control_circuit', 4,
        'minecraft:copper_ingot', 8)

    // D11 · 运行控制方块 MK II
    assemble('machining_control_casing_mk2', 4, 60, 2000000,
        'mekanism:steel_casing', 2,
        'mekanism:advanced_control_circuit', 2,
        'ae2:engineering_processor', 1)

    // D12 · 高强度支撑主轴
    assemble('high_strength_support_spindle', 8, 40, 1000000,
        'mekanism:ingot_steel', 16,
        'mekanism:ingot_osmium', 4,
        'mekanism:alloy_reinforced', 2)

    // D13 · 装配线格栅
    assemble('assembly_line_grating', 4, 20, 1000000,
        'minecraft:iron_bars', 4,
        'mekanism:ingot_steel', 2,
        'minecraft:iron_ingot', 2)

    // D14 · High Voltage Hazard Sign块
    assemble('high_voltage_hazard_sign_block', 1, 20, 1000000,
        'minecraft:iron_ingot', 1,
        'minecraft:yellow_dye', 1,
        'minecraft:redstone', 1)

    // D15 · 坚固钻头
    assemble('machine_casing_grinding_head', 4, 60, 2000000,
        'mekanism:ingot_steel', 8,
        'minecraft:diamond', 2,
        'minecraft:piston', 1)

    // D16 · 橙色ABS塑料机械外壳
    assemble('abs_orange_casing', 8, 20, 1000000,
        'industrialforegoing:plastic', 8,
        'mekanism:ingot_steel', 8,
        'minecraft:orange_dye', 1)

    // D17 · Generic Hazard Sign块
    assemble('generic_hazard_sign_block', 1, 20, 1000000,
        'minecraft:iron_ingot', 1,
        'minecraft:yellow_dye', 1,
        'minecraft:paper', 1)

    // D18 · 散热管道机械方块
    assemble('insulation_tile_mechanical_block', 4, 40, 1000000,
        'minecraft:copper_ingot', 4,
        'minecraft:quartz', 4,
        'alltheores:aluminum_ingot', 4)

    // D19 · 钢齿轮箱机械方块
    assemble('steel_gearbox', 2, 40, 1000000,
        'mekanism:ingot_steel', 8,
        'minecraft:piston', 2,
        'mekanism:ingot_osmium', 2)

    // D20 · 不锈钢耐腐蚀机械方块
    assemble('stainless_steel_corrosion_resistant_casing', 4, 40, 1000000,
        'mekanism:ingot_steel', 8,
        'mekanism:hdpe_sheet', 2,
        'mekanism:ingot_osmium', 2)

    // D21 · 精密加工机械方块
    assemble('precision_processing_mechanical_casing', 2, 60, 2000000,
        'mekanism:steel_casing', 2,
        'mekanism:alloy_reinforced', 2,
        'ae2:engineering_processor', 1)

    // D22 · 钨钢管道方块
    assemble('tungstensteel_pipe_casing', 4, 40, 1000000,
        'mekanism:ingot_steel', 8,
        'mekanism:alloy_reinforced', 2,
        'minecraft:copper_ingot', 2)

    // D23 · 浅蓝色ABS塑料机械外壳
    assemble('abs_light_bull_casing', 8, 20, 1000000,
        'industrialforegoing:plastic', 8,
        'mekanism:ingot_steel', 8,
        'minecraft:light_blue_dye', 1)

    // D25 · 青色ABS塑料机械外壳
    assemble('abs_cyan_casing', 8, 20, 1000000,
        'industrialforegoing:plastic', 8,
        'mekanism:ingot_steel', 8,
        'minecraft:cyan_dye', 1)

    // D26 · 铝制防冻机械方块
    assemble('frostproof_machine_casing', 16, 40, 1000000,
        'alltheores:aluminum_ingot', 24,
        'minecraft:packed_ice', 4,
        'mekanism:hdpe_sheet', 2)

    // D28 · 多功能机械方块
    assemble('multi_functional_casing', 16, 40, 1000000,
        'mmcr:basic_casing', 4,
        'alltheores:aluminum_ingot', 16,
        'mekanism:basic_control_circuit', 2)

    // D29 · 铝合金-8090蒙皮机械方块
    assemble('aluminum_alloy_8090_leather_covered_mechanical_block', 16, 20, 1000000,
        'alltheores:aluminum_ingot', 24,
        'minecraft:copper_ingot', 4,
        'industrialforegoing:plastic', 4)

    // D30 · 低温燃料管道机械方块
    assemble('low_temperature_fuel_pip', 16, 40, 1000000,
        'alltheores:aluminum_ingot', 16,
        'minecraft:copper_ingot', 8,
        'minecraft:packed_ice', 4)

    // D31 · 过滤器机械方块
    assemble('filter_casing', 16, 40, 1000000,
        'minecraft:iron_bars', 8,
        'alltheores:aluminum_ingot', 8,
        'gt_deco_materials:activated_carbon_filter_mesh', 4)

    // D32 · 防水机械方块
    assemble('watertight_casing', 8, 20, 1000000,
        'mekanism:ingot_steel', 8,
        'industrialforegoing:plastic', 4,
        'mekanism:hdpe_sheet', 1)

    // D33 · 高压气体储罐机械方块
    assemble('high_pressure_gas_storage_tanks_casing', 8, 40, 1000000,
        'mekanism:ingot_steel', 16,
        'modern_industrialization:carbon_plate', 4,
        'mekanism:ingot_osmium', 4)

    // D34 · 加速管道
    assemble('accelerated_pipeline', 4, 40, 1000000,
        'minecraft:copper_ingot', 8,
        'minecraft:piston', 2,
        'mekanism:basic_control_circuit', 1)

    // D35 · 绝对洁净过滤器机械方块
    assemble('law_filter_casing', 2, 60, 2000000,
        'kubejs:nast_microporous_membrane', 2,
        'ae2:quartz_glass', 2,
        'gt_deco_materials:activated_carbon_filter_mesh', 1)

    // D36 · 压缩管道机械方块
    assemble('compressor_pipe_casing', 4, 40, 1000000,
        'mekanism:ingot_steel', 8,
        'minecraft:copper_ingot', 4,
        'minecraft:piston', 1)

    // D37 · 压缩控制机械方块
    assemble('compressor_controller_casing', 2, 60, 2000000,
        'mekanism:advanced_control_circuit', 2,
        'minecraft:piston', 2,
        'mekanism:steel_casing', 2)
})
