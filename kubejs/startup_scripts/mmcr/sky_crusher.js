
MMCREvents.startup(event => {
    // 等级类型
    const api = event.getAPI()
    event.createMachine("kubejs:sky_crusher")
        .displayNameKey("machine.kubejs.sky_crusher")
        .recipePool("kubejs:sky_crushing")
        .appearance("somakeblocks:gray_graphene_line")
        .allowParallelism()
        .maxParallelAmount(2147483647)
        .register()

    
})
