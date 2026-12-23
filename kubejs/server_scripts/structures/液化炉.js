MMCREvents.server(event => {
    const api = event.getAPI()
    event.createStructure('nast_mmcr_core:liquefaction_furnace')
        .pattern("XXXXX", " AAA ", "     ", "     ")
        .pattern("XBBBX", "A   A", " XBX ", "     ")
        .pattern("XBBBX", "A   A", " BDB ", "  B  ")
        .pattern("XBBBX", "A   A", " XBX ", "     ")
        .pattern("XXCXX", " AAA ", "     ", "     ")
        .set('X', api.anyOf(
            api.block('nast_mmcr_core:ferromanganese_hull'),
            api.anyOfItemPorts(),
            api.anyOfFluidPorts(),
            api.anyOfEnergyInput()
        ))
        .set('A', api.levelSlot('nast_mmcr_core:blast_furnace_coil'))
        .set('B', api.block('nast_mmcr_core:ferromanganese_machine_casing'))
        .set('D', api.block('nast_mmcr_core:ferromanganese_pipe_casing'))
        .controller('C')
        .build()
})
