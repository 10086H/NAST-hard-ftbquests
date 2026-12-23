MMCREvents.server(event => {
    const api = event.getAPI()
    event.createStructure('nast_mmcr_core:lathe')
        .pattern("XXXXX", "XAAAX", "XXXXX")
        .pattern("XBBBX", "AD EA", "XBBBX")
        .pattern("XXXCX", "XAAAX", "XXXXX")
        .set('X', api.anyOf(
            api.block('nast_mmcr_core:ferromanganese_hull'),
            api.anyOfItemPorts(),
            api.anyOfEnergyInput()
        ))
        .set('A', api.block('minecraft:white_stained_glass'))
        .set('B', api.block('nast_mmcr_core:ferromanganese_machine_casing'))
        .set('D', api.state('minecraft:grindstone[face=floor,facing=north]'))
        .set('E', api.state('minecraft:stonecutter[facing=west]'))
        .controller('C')
        .build()
})
