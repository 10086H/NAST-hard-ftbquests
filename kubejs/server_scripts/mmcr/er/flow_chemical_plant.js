MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("flow_chemical_plant_controller")
        .pattern("AAAAA   AAAAA", "AXXXA   AXXXA", "AXXXA   AXXXA", "AXXXA   AXXXA", "AAAAA   AAAAA")
        .pattern("AXXXA   AXXXA", "X   XBBBX   X", "X   XBBBX   X", "X   XBBBX   X", "AXXXA   AXXXA")
        .pattern("AXXXA   AXXXA", "X   XBBBX   X", "X   DDDDD   X", "X    BBBX   X", "AXXXA   AXXXA")
        .pattern("AXXXA   AXXXA", "X   XBBBX   X", "X   XBCBX   X", "X   XBBBX   X", "AXXXA   AXXXA")
        .pattern("AAAAA   AAAAA", "AXXXA   AXXXA", "AXXXA   AXXXA", "AXXXA   AXXXA", "AAAAA   AAAAA")
        .set('X', api.block('laboratoryblocks:laboratory_glass'))
        .set('A', api.block('somakeblocks:white_black_mesh'))
        .set('B', api.anyOf(api.block('somakeblocks:black_mesh_block'),
        api.anyOfItemPorts(), //物品输入输出
        api.anyOfFluidPorts(), //流体输入输出
        api.anyOfEnergyInput(), //能量输入
        api.factoryController(), //工厂控制器
        api.parallelControllers() )) //并行控制器
        .set('D', api.block('laboratoryblocks:laboratory_vent'))
        .portRequirements(api.portRequirements({
        item_input_bus:     [1, 1],          // 至少 1 个物品输入仓
        item_output_bus:    [1, 5],          // 至少 1 个物品输出仓
        fluid_input_hatch:  [1, 5],          // 至少 1 个流体输入仓    
        fluid_output_hatch:  [1, 5],          // 至少 1 个流体输出仓      
        energy_input_hatch: [1, 5],          // 至少 1 个能量输入仓
        }))
        .controller('C')
        .build()
        
})
