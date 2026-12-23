MMCREvents.startup(event => {
    event.createMachine("in-process_plant_controller") //机器id
        .displayNameKey("再处理工厂控制器")               //机器名称
        .recipePool("in-process_plant")
        .appearance("somakeblocks:lime_black_mesh")         //外观方块
        .allowParallelism()                      //允许并行
        .allowMultithreading()                   //允许线程
        .maxParallelAmount(2147483647)           //并行数量
        .register()
})
