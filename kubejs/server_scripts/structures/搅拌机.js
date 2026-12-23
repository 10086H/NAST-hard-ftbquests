MMCREvents.server(event => {
    const api = event.getAPI()
    event.createStructure('nast_mmcr_core:mixer')
        .pattern("AAAAA", "AXXXA", "ABBBA", "AXXXA")
        .pattern("AXXXA", "XD DX", "B D B", "XD DX")
        .pattern("AXXXA", "X D X", "BDDDB", "X D X")
        .pattern("AXXXA", "XD DX", "B D B", "XD DX")
        .pattern("AACAA", "AXXXA", "ABBBA", "AXXXA")
        .set('X', api.block('nast_mmcr_core:ferromanganese_machine_casing'))
        .set('A', api.anyOf(
            api.block('nast_mmcr_core:ferromanganese_hull'),
            api.anyOfItemPorts(),
            api.anyOfFluidPorts(),
            api.anyOfChemicalPorts(),
            api.anyOfEnergyInput()
        ))
        .set('B', api.block('minecraft:white_stained_glass'))
        .set('D', api.block('nast_mmcr_core:ferromanganese_pipe_casing'))
        .controller('C')
        .build()
})
