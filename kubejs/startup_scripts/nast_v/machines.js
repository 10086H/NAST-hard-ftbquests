// NAST V02 · Stage V machine registrations only. Structure definitions belong in server_scripts.
MMCREvents.startup(event => {
    function machine(id) {
        return event.createMachine(id)
            .displayNameKey(id)
            .allowParallelism()
            .maxParallelAmount(2147483647)
            .allowMultithreading()
    }

    // 13 · 精密机械加工中心
    machine('mmcr:nast_v_precision')
        .appearance('gt_deco_materials:hyper_mechanical_casing')
        .recipePool(
            'mmcr:nast_v_precision',
            'mmcr:nast_v_controller'
        )
        .register()

    // 02 · 大气分离塔
    machine('mmcr:nast_v_air')
        .appearance('gt_deco_materials:hyper_mechanical_casing')
        .recipePool('mmcr:nast_v_air')

        .register()

    // 04 · 矿物洗选中心
    machine('mmcr:nast_v_wash')
        .appearance('gt_deco_materials:high_strength_concrete')
        .recipePool('mmcr:nast_v_wash')
        .register()

    // 06 · 电解精炼阵列
    machine('mmcr:nast_v_electrolysis')
        .appearance('gt_deco_materials:high_strength_concrete')
        .recipePool('mmcr:nast_v_electrolysis')
        .register()

    // 07 · 石化裂解塔
    machine('mmcr:nast_v_cracking')
        .appearance('gt_deco_materials:high_strength_concrete')
        .recipePool('mmcr:nast_v_cracking')
        .register()

    // 08 · 精细化学反应器
    machine('mmcr:nast_v_chemistry')
        .appearance('gt_deco_materials:high_strength_concrete')
        .recipePool('mmcr:nast_v_chemistry')
        .register()

    // 05 · 湿法冶金反应池
    machine('mmcr:nast_v_hydro')
        .appearance('gt_deco_materials:high_strength_concrete')
        .recipePool('mmcr:nast_v_hydro')
        .register()

    // 09 · 高分子聚合厂
    machine('mmcr:nast_v_polymer')
        .appearance('gt_deco_materials:high_strength_concrete')
        .recipePool('mmcr:nast_v_polymer')
        .register()

    console.info('[NAST-V04] Submitted 8 standalone machines; industrial module registered in drill/extractor.js')
})
