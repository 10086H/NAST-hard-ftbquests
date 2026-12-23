// 高效压缩灌注工厂
MMCREvents.startup(event => {
    event.createMachine('mmcr:high_efficiency_compression_infusion_factory')
        .displayNameKey('mmcr:high_efficiency_compression_infusion_factory')
        .appearance('mekanism:block_refined_obsidian')
        .recipePool('mmcr:high_efficiency_compression_infusion')
        .allowParallelism()
        .maxParallelAmount(2147483647)
        .allowMultithreading()
        .register()
})
