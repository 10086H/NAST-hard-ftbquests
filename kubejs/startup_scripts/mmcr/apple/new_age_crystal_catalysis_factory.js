MMCREvents.startup(event => {
    event.createMachine("new_age_crystal_catalysis_factory") //机器id
        .displayNameKey("新时代水晶催化工厂") //机器名称
        .recipePool("mmcr:new_age_crystal_catalysis_factory")                //配方id
        .appearance("somakeblocks:pink_white_mesh") //外观方块
        .allowMultithreading()                   //允许线程
        .register()
})
