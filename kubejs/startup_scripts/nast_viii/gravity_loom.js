// 引力织井 · 第Ⅷ阶段，双轨交织
MMCREvents.startup(event => {
    event.createMachine('mmcr:nast_viii_gravity_loom')
        .displayNameKey('mmcr:nast_viii_gravity_loom')
        .appearance('gt_deco_materials:dimension_injection_casing')
        .recipePool('mmcr:nast_viii_gravity_loom')
        .allowParallelism()
        .maxParallelAmount(2147483647)
        .allowMultithreading()
        .register()
})
