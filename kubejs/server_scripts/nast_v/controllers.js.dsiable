// Each controller recipe becomes available with its matching machine item.
MMCREvents.server(event => {
    let found = 0

    // 13 · 精密机械加工中心
    if (Item.exists('mmcr:nast_v_precision_controller')) {
        new MachineRecipeBuilderJS('mmcr:nast_v/core_13')
            .recipePool('mmcr:advanced_component_assembly_machine')
            .tickTime(100)
            .parallelized(true)
            .maxThreads(2147483647)
            .itemInput('mekanism:ingot_steel', 64)
            .itemInput('modern_industrialization:carbon_plate', 16)
            .itemInput('mekanism:ultimate_control_circuit', 8)
            .itemInput('mekanism:alloy_atomic', 16)
            .itemInput('ae2:quartz_glass', 32)
            .itemOutput('mmcr:nast_v_precision_controller', 1)
            .energyPerTick(1000000)
            .build()
        found++
    }

    // 01 · 深渊工业提取器
    if (Item.exists('mmcr:abyss_industrial_extractor_controller')) {
        new MachineRecipeBuilderJS('mmcr:nast_v/core_01')
            .recipePool('mmcr:nast_v_controller')
            .tickTime(100)
            .parallelized(true)
            .maxThreads(2147483647)
            .itemInput('gt_deco_materials:integral_framework_lv', 4)
            .itemInput('mmcr:abyss_extractor_controller', 1)
            .itemInput('modern_industrialization:steel_drill_head', 4)
            .itemOutput('mmcr:abyss_industrial_extractor_controller', 1)
            .energyPerTick(1000000)
            .build()
        found++
    }

    // 02 · 大气分离塔
    if (Item.exists('mmcr:nast_v_air_controller')) {
        new MachineRecipeBuilderJS('mmcr:nast_v/core_02')
            .recipePool('mmcr:nast_v_controller')
            .tickTime(100)
            .parallelized(true)
            .maxThreads(2147483647)
            .itemInput('gt_deco_materials:integral_framework_lv', 4)
            .itemInput('kubejs:nast_microporous_membrane', 4)
            .itemOutput('mmcr:nast_v_air_controller', 1)
            .energyPerTick(1000000)
            .build()
        found++
    }

    // 04 · 矿物洗选中心
    if (Item.exists('mmcr:nast_v_wash_controller')) {
        new MachineRecipeBuilderJS('mmcr:nast_v/core_04')
            .recipePool('mmcr:nast_v_controller')
            .tickTime(100)
            .parallelized(true)
            .maxThreads(2147483647)
            .itemInput('gt_deco_materials:integral_framework_lv', 4)
            .itemInput('mekanism:ingot_steel', 16)
            .itemOutput('mmcr:nast_v_wash_controller', 1)
            .energyPerTick(1000000)
            .build()
        found++
    }

    // 06 · 电解精炼阵列
    if (Item.exists('mmcr:nast_v_electrolysis_controller')) {
        new MachineRecipeBuilderJS('mmcr:nast_v/core_06')
            .recipePool('mmcr:nast_v_controller')
            .tickTime(100)
            .parallelized(true)
            .maxThreads(2147483647)
            .itemInput('gt_deco_materials:integral_framework_lv', 4)
            .itemInput('minecraft:copper_ingot', 32)
            .itemOutput('mmcr:nast_v_electrolysis_controller', 1)
            .energyPerTick(1000000)
            .build()
        found++
    }

    // 07 · 石化裂解塔
    if (Item.exists('mmcr:nast_v_cracking_controller')) {
        new MachineRecipeBuilderJS('mmcr:nast_v/core_07')
            .recipePool('mmcr:nast_v_controller')
            .tickTime(100)
            .parallelized(true)
            .maxThreads(2147483647)
            .itemInput('gt_deco_materials:integral_framework_lv', 6)
            .itemInput('ae2:quartz_glass', 32)
            .itemOutput('mmcr:nast_v_cracking_controller', 1)
            .energyPerTick(1000000)
            .build()
        found++
    }

    // 08 · 精细化学反应器
    if (Item.exists('mmcr:nast_v_chemistry_controller')) {
        new MachineRecipeBuilderJS('mmcr:nast_v/core_08')
            .recipePool('mmcr:nast_v_controller')
            .tickTime(100)
            .parallelized(true)
            .maxThreads(2147483647)
            .itemInput('gt_deco_materials:integral_framework_lv', 6)
            .itemInput('modern_industrialization:carbon_plate', 8)
            .itemOutput('mmcr:nast_v_chemistry_controller', 1)
            .energyPerTick(1000000)
            .build()
        found++
    }

    // 05 · 湿法冶金反应池
    if (Item.exists('mmcr:nast_v_hydro_controller')) {
        new MachineRecipeBuilderJS('mmcr:nast_v/core_05')
            .recipePool('mmcr:nast_v_controller')
            .tickTime(100)
            .parallelized(true)
            .maxThreads(2147483647)
            .itemInput('gt_deco_materials:integral_framework_lv', 6)
            .itemInput('modern_industrialization:titanium_ingot', 16)
            .itemOutput('mmcr:nast_v_hydro_controller', 1)
            .energyPerTick(1000000)
            .build()
        found++
    }

    // 09 · 高分子聚合厂
    if (Item.exists('mmcr:nast_v_polymer_controller')) {
        new MachineRecipeBuilderJS('mmcr:nast_v/core_09')
            .recipePool('mmcr:nast_v_controller')
            .tickTime(100)
            .parallelized(true)
            .maxThreads(2147483647)
            .itemInput('gt_deco_materials:integral_framework_lv', 6)
            .itemInput('modern_industrialization:titanium_gear', 8)
            .itemOutput('mmcr:nast_v_polymer_controller', 1)
            .energyPerTick(1000000)
            .build()
        found++
    }
    console.info('[NAST-V01] Submitted ' + found + '/9 controller recipes')
})
