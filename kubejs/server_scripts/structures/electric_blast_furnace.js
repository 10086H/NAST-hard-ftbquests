MMCREvents.server(event => {
    const api = event.getAPI()

    event.createStructure('nast_mmcr_core:electric_blast_furnace')
        .pattern(['AAA', 'XXX', 'XXX', 'AAA'])
        .pattern(['AAA', 'X X', 'X X', 'AAA'])
        .pattern(['ACA', 'XXX', 'XXX', 'AAA'])
        .set('A', api.anyOf(
            api.block('nast_mmcr_core:heatproof_machine_casing'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfEnergyInput(),
            api.anyOfChemicalInput(),
            api.anyOfFluidInput()
        ))
        .set('X', api.levelSlot('nast_mmcr_core:blast_furnace_coil'))
        .controller('C')
        .build()
})
