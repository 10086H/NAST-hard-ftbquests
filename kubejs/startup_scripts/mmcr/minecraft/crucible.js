MMCREvents.startup(event => {
    event.createMachine("mmcr:crucible") //机器id
        .displayNameKey("坩埚")               //机器名称
        .recipePool("mmcr:crucible")
        .appearance("minecraft:terracotta")         //外观方块
        .allowParallelism()                      //允许并行
        .allowMultithreading()                   //允许线程
        .maxParallelAmount(2147483647)           //并行数量
        .register()
})
