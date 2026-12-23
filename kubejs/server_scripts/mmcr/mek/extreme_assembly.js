MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("extreme_assembly")
        .pattern("XXXXXXXXX", "XAAAAAAAX", "XXXXXXXXX")
        .pattern("XXXXXXXXX", "ABBBBBBBA", "XAAAAAAAX")
        .pattern("XXXXXXXXX", "ABBBBBBBA", "XAAAAAAAX")
        .pattern("XXXXXXXXX", "ABBBBBBBA", "XAAAAAAAX")
        .pattern("XXXXXXXXX", "XAAACAAAX", "XXXXXXXXX")
        .set('X', api.block('mmcr:basic_casing'))
        .set('A', api.anyOf(api.block('laboratoryblocks:laboratory_glass'),api.block('mmcr:appflux_me_flux_input_interface'),
        api.anyOfItemPorts(),     //物品输入输出
        api.anyOfFluidPorts(),    //流体输入输出
        api.factoryController(),  //工厂控制器
        api.parallelControllers() //并行控制器
        )) 
        .set('B', api.block('bigreactors:insanite_block'))
        .controller('C')
        .build()










})
