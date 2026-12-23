MMCREvents.startup(event => {
    event.createMachine("distillation_plant") //机器id
        .displayNameKey("蒸馏工厂")               //机器名称
        .recipePool("mmcr:hog_still")
        .appearance("mmcr:basic_casing")         //外观方块
        .allowParallelism()                      //允许并行
        .allowMultithreading()                   //允许线程
        .maxParallelAmount(2147483647)           //并行数量
        .register()
})
