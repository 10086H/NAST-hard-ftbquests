MMCREvents.startup(event => {
    event.createMachine("fission_reactor_controller") //机器id
        .displayNameKey("通用裂变反应堆控制器")               //机器名称
        .recipePool("fission_reactor")
        .appearance("laboratoryblocks:reinforced_laboratory_block")         //外观方块
        .allowParallelism()                      //允许并行
        .allowMultithreading()                   //允许线程
        .maxParallelAmount(65535)           //并行数量
        .register()
})
