MMCREvents.startup(event => {
    event.createMachine("super_charging") //机器id
        .displayNameKey("充能充能台") //机器名称
        .recipePool("mmcr:super_charging")                //配方id
        .appearance("somakeblocks:light_gray_black_mesh") //外观方块
        .allowMultithreading()                   //允许线程
        .allowParallelism()                      //允许并行
        .maxParallelAmount(2147483647)           //并行数量
        .register()
})
