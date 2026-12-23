MMCREvents.startup(event => {
    event.createMachine("advanced_component_assembly_machine") //机器id
        .displayNameKey("高级元件组装机") //机器名称
        .recipePool("mmcr:advanced_component_assembly_machine")                //配方id
        .appearance("somakeblocks:yellow_white_mesh") //外观方块
        .allowParallelism()                      //允许并行
        .maxParallelAmount(2147483647)           //并行数量
        .allowMultithreading()                   //允许线程
        .register()
})
