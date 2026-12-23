// R01 · 钛钨冶金与电力高炉配套；A04、A05、A15、A16 仍在 processes.js。
MMCREvents.server(event => {
    // A17 · 精细化学反应器 · 酸洗除杂 → 高纯二氧化钛
    new MachineRecipeBuilderJS('mmcr:nast_v/a17')
        .recipePool('mmcr:nast_v_chemistry')
        .tickTime(80)
        .parallelized(true)
        .maxThreads(2147483647)
        .itemInput('kubejs:nast_titanium_concentrate', 32)
        .fluidInput('modern_industrialization:hydrochloric_acid', 1000)
        .itemOutput('kubejs:nast_titanium_dioxide', 32)
        .energyPerTick(1000000)
        .build()

  

    // A19 · 湿法冶金反应池 · 分段提纯 → 三氧化钨
    new MachineRecipeBuilderJS('mmcr:nast_v/a19')
        .recipePool('mmcr:nast_v_hydro')
        .tickTime(60)
        .parallelized(true)
        .maxThreads(2147483647)
        .itemInput('kubejs:nast_tungsten_concentrate', 16)
        .fluidInput('modern_industrialization:sodium_hydroxide', 1000)
        .fluidInput('modern_industrialization:hydrochloric_acid', 500)
        .itemOutput('kubejs:nast_tungsten_trioxide', 16)
        .energyPerTick(1000000)
        .build()

   

    // A21 · 精密机械加工中心 · 模压 → 钨生坯
    new MachineRecipeBuilderJS('mmcr:nast_v/a21')
        .recipePool('mmcr:nast_v_precision')
        .tickTime(40)
        .parallelized(true)
        .maxThreads(2147483647)
        .itemInput('kubejs:nast_refined_tungsten_powder', 16)
        .fluidInput('modern_industrialization:lubricant', 50)
        .itemOutput('kubejs:nast_green_tungsten_compact', 16)
        .energyPerTick(1000000)
        .build()

    // 精密机械加工中心 · 控制器制造 → 电力高炉控制器
    new MachineRecipeBuilderJS('mmcr:nast_v/core_ebf')
        .recipePool('mmcr:nast_v_controller')
        .tickTime(100)
        .parallelized(true)
        .maxThreads(2147483647)
        .itemInput('gt_deco_materials:integral_framework_lv', 4)
        .itemInput('minecraft:blast_furnace', 2)
        .itemInput('mekanism:advanced_control_circuit', 4)
        .itemOutput('mmcr:electric_blast_furnance_controller', 1)
        .energyPerTick(1000000)
        .build()

    // 高级建材组装机 · 白铜线圈方块
    new MachineRecipeBuilderJS('mmcr:nast_v/building/cupronickel_coil_block')
        .recipePool('treeoflight:advanced_materials')
        .tickTime(40)
        .parallelized(true)
        .maxThreads(1)
        .itemInput('minecraft:copper_ingot', 24)
        .itemInput('alltheores:nickel_ingot', 8)
        .itemInput('ae2:quartz_glass', 4)
        .itemOutput('gt_deco_materials:cupronickel_coil_block', 8)
        .energyPerTick(1000000)
        .build()
})
