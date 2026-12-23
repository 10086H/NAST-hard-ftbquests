MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("advanced_component_assembly_machine")
        .pattern("XXXXXXXXX", "XXXXXXXXX", "XXXXXXXXX")
        .pattern("XXXXXXXXX", "XAAAAAAAX", "XXXXXXXXX")
        .pattern("XXXXXXXXX", "XAAAAAAAX", "XXXXXXXXX")
        .pattern("XXXXXXXXX", "XAAAAAAAX", "XXXXXXXXX")
        .pattern("XXXXXXXXX", "XXXXCXXXX", "XXXXXXXXX")
        .set('X', api.anyOf(api.block('somakeblocks:yellow_white_mesh'),
        api.anyOfItemPorts(),                  //物品输入输出
        api.anyOfEnergyInput(),                //能量输入
        api.factoryController(),               //工厂控制器
        api.parallelControllers())  )          //并行控制器
        .set('A', api.state('advanced_ae:data_entangler'))
        .controller('C')
        .build()
})
