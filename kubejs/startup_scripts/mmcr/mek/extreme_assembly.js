MMCREvents.startup(event => {
    event.createMachine("extreme_assembly") //机器id
        .displayNameKey("极限装配机") //机器名称
        .appearance("mmcr:basic_casing") //外观方块
        .allowParallelism()                      //允许并行
        .allowMultithreading()                   //允许线程
        .maxParallelAmount(65535)           //并行数量
        .register()
})
