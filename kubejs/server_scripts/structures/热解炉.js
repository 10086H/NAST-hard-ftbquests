MMCREvents.server(event => {
    const api = event.getAPI()
    event.createStructure('nast_mmcr_core:pyrolyse_oven')
        .pattern("AAA", "ABA", "AAA")
        .pattern("XXX", "X X", "XXX")
        .pattern("XXX", "X X", "XXX")
        .pattern("XXX", "X X", "XXX")
        .pattern("AAA", "ACA", "AAA")
        .set('X', api.levelSlot('nast_mmcr_core:blast_furnace_coil'))
        .set('A', api.anyOf(
            api.block('nast_mmcr_core:ferromanganese_hull'),
            api.anyOfItemPorts(),
            api.anyOfFluidPorts(),
            api.anyOfChemicalPorts(),
            api.anyOfEnergyInput()
        ))
        .set('B', api.block('nast_mmcr_core:ferromanganese_machine_casing'))
        .controller('C')
        .build()
})
