MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("super_charging")
        .pattern("AAAAA", "XXAXX", "XXXXX", "XXXXX", "XXXXX")
        .pattern("AAAAA", "XAAAX", "X   X", "X   X", "XXXXX")
        .pattern("AAAAA", "AAAAA", "X   X", "X   X", "XXXXX")
        .pattern("AAAAA", "XAAAX", "X   X", "X   X", "XXXXX")
        .pattern("AACAA", "XXAXX", "XXXXX", "XXXXX", "XXXXX")
        .set('X', api.block('laboratoryblocks:laboratory_glass'))
        .set('A', api.anyOf(api.block('somakeblocks:light_gray_black_mesh'),
        api.anyOfItemPorts(),                  //物品输入输出
        api.anyOfEnergyInput(),                //能量输入
        api.factoryController(),               //工厂控制器
        api.parallelControllers()              //并行控制器
        ))
        .controller('C')
        .build()
})
