MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("fuel_production_plant")
        .pattern("XXXXX", "XAAAX", "XXXXX")
        .pattern("XXXXX", "A   A", "XAAAX")
        .pattern("XXXXX", "A   A", "XAAAX")
        .pattern("XXXXX", "A   A", "XAAAX")
        .pattern("XXXXX", "XACAX", "XXXXX")
        .set('X', api.block('somakeblocks:gray_black_mesh'))
        .set('A', api.anyOf(api.block('somakeblocks:graphene_glass'),
        api.anyOfItemPorts(),                  //物品输入输出
        api.anyOfFluidPorts(),                 //流体输入输出
        api.anyOfChemicalPorts(),              //化学品输入输出
        api.anyOfEnergyInput(),                //能量输入
        api.factoryController(),               //工厂控制器
        api.parallelControllers()              //并行控制器
        ))
        .controller('C')
        .build()
})
