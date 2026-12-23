MMCREvents.startup(event => {
    event.createMachine("fuel_production_plant") //机器id
        .displayNameKey("燃料生产工厂") //机器名称
        .recipePool("mmcr:fuel_production_plant")                //配方id
        .appearance("somakeblocks:gray_black_mesh") //外观方块
        .allowParallelism()                      //允许并行
        .allowMultithreading()                   //允许线程
        .maxParallelAmount(2147483647)           //并行数量
        .register()
})
