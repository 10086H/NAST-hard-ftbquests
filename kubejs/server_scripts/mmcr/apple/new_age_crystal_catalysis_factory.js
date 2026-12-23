MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("new_age_crystal_catalysis_factory")
        .pattern("XXXXX", "AAAAA", "AAAAA", "AAAAA", "XXXXX")
        .pattern("XXXXX", "A   A", "A   A", "A   A", "XXXXX")
        .pattern("XXXXX", "A   A", "A   A", "A   A", "XXXXX")
        .pattern("XXXXX", "A   A", "A   A", "A   A", "XXXXX")
        .pattern("XXCXX", "AAAAA", "AAAAA", "AAAAA", "XXXXX")
        .set('X', api.anyOf(api.block('somakeblocks:pink_white_mesh'),
        api.anyOfItemPorts(),                  //物品输入输出
        api.anyOfEnergyInput(),                //能量输入
        api.anyOfFluidInput(),                 //流体输入输出
        api.factoryController(),               //工厂控制器
        ))
        .set('A', api.block('laboratoryblocks:laboratory_glass'))
        .controller('C')
        .build()


})
