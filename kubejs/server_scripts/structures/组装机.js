MMCREvents.server(event => {
    const api = event.getAPI()
    event.createStructure('nast_mmcr_core:assembler')
        .pattern("XXXXXXX", "XAAAAAX", "XAAAAAX", "XXXXXXX")
        .pattern("XBBBBBX", "A     A", "AD   DA", "XBBBBBX")
        .pattern("XBBBBBX", "A     A", "A     A", "XBBBBBX")
        .pattern("XXXCXXX", "XAAAAAX", "XAAAAAX", "XXXXXXX")
        .set('X', api.anyOf(
            api.block('nast_mmcr_core:ferromanganese_hull'),
            api.anyOfItemPorts(),
            api.anyOfFluidPorts(),
            api.anyOfEnergyInput()
        ))
        .set('A', api.block('minecraft:white_stained_glass'))
        .set('B', api.block('nast_mmcr_core:ferromanganese_machine_casing'))
        .set('D', api.state('mekanism:laser[active=false,facing=down,fluid_logged=empty]'))
        .controller('C')
        .build()
})
