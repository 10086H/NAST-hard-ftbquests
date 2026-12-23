MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("distillation_plant")
        .pattern("AAAAAAAAAAAAA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "ABBBBBBBBBBBA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AAAAAAAAAAAAA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "X           X", "X           X", "X           X", "X           X", "X           X", "BDDDDDDDDDDDB", "X           X", "X           X", "X           X", "X           X", "X           X", "AXXXXXXXXXXXA")
        .pattern("AAAAAAAAAAAAA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "ABBBBBCBBBBBA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AXXXXXXXXXXXA", "AAAAAAAAAAAAA")
        .set('X', api.block('laboratoryblocks:laboratory_glass'))
        .set('A', api.block('mmcr:basic_casing'))
        .set('B', api.anyOf(api.block('mmcr:basic_casing'),
        api.anyOfFluidPorts(), //流体输入输出
        api.anyOfEnergyInput(), //能量输入
        api.factoryController(), //工厂控制器
        api.parallelControllers())  ) //并行控制器
        .set('D', api.block('laboratoryblocks:laboratory_vent'))
        .portRequirements(api.portRequirements({
        fluid_input_hatch:  [1, 5],          // 至少 1 个流体输入仓
        fluid_output_hatch: [1, 5],          // 至少 1 个流体输出仓
        energy_input_hatch: [1, 5],          // 至少 1 个能量输入仓
        }))
        .controller('C')
        .build()
})
