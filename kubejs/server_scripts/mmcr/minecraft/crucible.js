MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("mmcr:crucible")
        .pattern("AAAAA", "AXXXA", "AXXXA", "AXXXA")
        .pattern("ABBBA", "X   X", "X   X", "X   X")
        .pattern("ABBBA", "X   X", "X   X", "X   X")
        .pattern("AAAAA", "AXCXA", "AXXXA", "AXXXA")
        .set('X', api.anyOf(api.block('minecraft:terracotta'),
        api.anyOfItemInput(),   //物品输入
        api.anyOfFluidPorts(),  //流体输入输出
        api.anyOfEnergyInput(),   //能量输入
        api.factoryController(), //工厂控制器
        api.parallelControllers())  ) //并行控制器
        .set('A', api.block('minecraft:terracotta'))
        .set('B', api.block('minecraft:netherrack'))
        .controller('C')
        .build()
})
