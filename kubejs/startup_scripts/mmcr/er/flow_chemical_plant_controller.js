MMCREvents.startup(event => {
    event.createMachine("flow_chemical_plant_controller") //机器id
        .displayNameKey("流化工厂控制器")               //机器名称
        .recipePool("flow_chemical_plant")
        .appearance("somakeblocks:black_mesh_block")         //外观方块
        .allowParallelism()                      //允许并行
        .allowMultithreading()                   //允许线程
        .maxParallelAmount(2147483647)           //并行数量
        .register()
})
