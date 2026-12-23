MMCREvents.server(event => {
    const api = event.getAPI()
    const base = api.levelSlot('nast_mmcr_core:primitive_blast_furnace_base')

    event.createStructure("nast_mmcr_core:primitive_blast_furnace")
        .pattern("AAAAA", "XBBBX", "XXXXX", "XXXXX", "DEEEM", "     ", "     ")
        .pattern("AFFFA", "B   B", "X   X", "X   X", "HXXXI", " XBX ", "  X  ")
        .pattern("AFFFA", "B   B", "X   X", "X   X", "HX XI", " B B ", " X X ")
        .pattern("AFFFA", "B   B", "X   X", "X   X", "HXXXI", " XBX ", "  X  ")
        .pattern("AAAAA", "XBBBX", "XXCXX", "XXXXX", "JKKKL", "     ", "     ")
        .set('X', api.block('nast_mmcr_core:firebricks'))
        .set('A', api.anyOf(
            api.block('minecraft:stone_bricks'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.block('mmcr:heat_input_hatch'),
            api.anyOfEnergyInput()
        ))
        .set('B', api.block('nast_mmcr_core:firebrick_combustion_chamber'))
        .set('D', api.state('minecraft:nether_brick_stairs[facing=south,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('E', api.state('minecraft:nether_brick_stairs[facing=south,half=bottom,shape=straight,waterlogged=false]'))
        .set('F', base)
        .set('H', api.state('minecraft:nether_brick_stairs[facing=east,half=bottom,shape=straight,waterlogged=false]'))
        .set('I', api.state('minecraft:nether_brick_stairs[facing=west,half=bottom,shape=straight,waterlogged=false]'))
        .set('J', api.state('minecraft:nether_brick_stairs[facing=north,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('K', api.state('minecraft:nether_brick_stairs[facing=north,half=bottom,shape=straight,waterlogged=false]'))
        .set('L', api.state('minecraft:nether_brick_stairs[facing=west,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('M', api.state('minecraft:nether_brick_stairs[facing=west,half=bottom,shape=outer_left,waterlogged=false]'))
        .controller('C')
        .build()
})
