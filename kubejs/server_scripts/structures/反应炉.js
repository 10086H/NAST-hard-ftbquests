MMCREvents.server(event => {
    const api = event.getAPI()
    event.createStructure('nast_mmcr_core:reaction_furnace')
        .pattern("KKKKK", " AAA ", " AAA ", " XXX ", "     ")
        .pattern("KBBBK", "A   A", "A   A", "XBBBX", " XXX ")
        .pattern("KBBBK", "A   A", "A   A", "XBBBX", " XXX ")
        .pattern("KBBBK", "A   A", "A   A", "XBBBX", " XXX ")
        .pattern("KKCKK", " AAA ", " AAA ", " XXX ", "     ")
        .set('K', api.anyOf(
            api.block('nast_mmcr_core:ferromanganese_hull'),
            api.anyOfItemPorts(),
            api.anyOfFluidPorts(),
            api.anyOfChemicalPorts(),
            api.anyOfEnergyInput()
        ))
        .set('X', api.anyOf(
            api.block('nast_mmcr_core:ferromanganese_hull'),
            api.anyOfItemPorts(),
            api.anyOfFluidPorts(),
            api.anyOfEnergyInput()
        ))
        .set('A', api.levelSlot('nast_mmcr_core:blast_furnace_coil'))
        .set('B', api.block('nast_mmcr_core:ferromanganese_machine_casing'))
        .controller('C')
        .build()
})
