MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("in-process_plant_controller")
        .pattern("XXXXX", "XXXXX", "XXXXX", "XXXXX", "XXXXX", "XXXXX", "XXXXX", "XXXXX")
        .pattern("XAAAX", "X   X", "X   X", "X   X", "X   X", "X   X", "X   X", "XXXXX")
        .pattern("XAAAX", "X   X", "X   X", "X   X", "X   X", "X   X", "X   X", "XXBXX")
        .pattern("XAAAX", "X   X", "X   X", "X   X", "X   X", "X   X", "X   X", "XXXXX")
        .pattern("XXXXX", "XXCXX", "XXXXX", "XXXXX", "XXXXX", "XXXXX", "XXXXX", "XXXXX")
        .set('X', api.anyOf(api.block('somakeblocks:lime_black_mesh'),
        api.anyOfFluidInput(), //流体输入输出
        api.anyOfItemOutput(), //物品输出
        api.anyOfEnergyInput(), //能量输入
        api.factoryController(),               //工厂控制器
        api.parallelControllers())  )          //并行控制器
        .set('A', api.block('bigreactors:reprocessorcollector'))
        .set('B', api.anyOf(api.block('mmcr:item_input_bus_ludicrous'),
        api.anyOfItemInput(), )) //物品输入
        .portRequirements(api.portRequirements({
        item_input_bus:     [1, 1],          // 至少 1 个物品输入仓
        item_output_bus:    [1, 5],          // 至少 1 个物品输出仓
        fluid_input_hatch:  [1, 5],          // 至少 1 个流体输入仓       
        energy_input_hatch: [1, 5],          // 至少 1 个能量输入仓
        }))
        .controller('C')
        .build()
})
