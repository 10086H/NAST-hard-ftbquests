// V08-A · 10 · 等离子熔炼炉
MMCREvents.startup(event => {
    event.createMachine('mmcr:nast_vi_plasma')
        .displayNameKey('mmcr:nast_vi_plasma')
        .appearance('gt_deco_materials:inner_lining_of_smelting_furnace_casing')
        .recipePool('mmcr:nast_vi_plasma')
        .allowParallelism()
        .maxParallelAmount(2147483647)
        .allowMultithreading()
        .register()
})
