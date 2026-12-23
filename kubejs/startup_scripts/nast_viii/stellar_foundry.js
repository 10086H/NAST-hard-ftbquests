// 恒星铸造阵列 · 机器和配方池与结构共用 ID。
MMCREvents.startup(event => {
    event.createMachine('mmcr:nast_viii_stellar_foundry')
        .displayNameKey('mmcr:nast_viii_stellar_foundry')
        .appearance('gt_deco_materials:dimension_injection_casing')
        .recipePool('mmcr:nast_viii_stellar_foundry')
        .allowParallelism()
        .maxParallelAmount(2147483647)
        .allowMultithreading()
        .register()
})
