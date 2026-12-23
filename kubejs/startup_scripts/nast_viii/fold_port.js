// 折界天港 · 第Ⅷ阶段，空间封装与展开
MMCREvents.startup(event => {
    event.createMachine('mmcr:nast_viii_fold_port')
        .displayNameKey('mmcr:nast_viii_fold_port')
        .appearance('gt_deco_materials:dimension_injection_casing')
        .recipePool('mmcr:nast_viii_fold_port')
        .allowParallelism()
        .maxParallelAmount(2147483647)
        .allowMultithreading()
        .register()
})
