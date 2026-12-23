MMCREvents.server(event => {
    const api = event.getAPI()
    const hull = api.block('nast_mmcr_core:ferromanganese_hull')
    const casing = api.block('nast_mmcr_core:ferromanganese_machine_casing')
    const withPorts = block => api.anyOf(
        block,
        api.anyOfItemPorts(),
        api.anyOfFluidPorts(),
        api.anyOfChemicalPorts(),
        api.anyOfHeatInput(),
        api.anyOfEnergyInput()
    )

    event.createStructure('nast_mmcr_core:autoclave')
        .pattern("KJK", " X ", " X ", "   ")
        .pattern("JXJ", "XBX", "XBX", " X ")
        .pattern("KCK", " X ", " X ", "   ")
        .set('X', hull)
        .set('J', withPorts(casing))
        .set('K', withPorts(hull))
        .set('B', api.block('nast_mmcr_core:ferromanganese_pipe_casing'))
        .controller('C')
        .build()
})
