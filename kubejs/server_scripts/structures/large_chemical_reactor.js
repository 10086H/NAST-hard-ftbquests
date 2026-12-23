MMCREvents.server(event => {
    const api = event.getAPI()
    const casing = api.block('nast_mmcr_core:inert_machine_casing')

    // 后、中、前三个切片。固定 10 个机壳和管道后方的 1 个线圈等级槽。
    event.createStructure('nast_mmcr_core:large_chemical_reactor')
        .pattern(['AAA', 'AXA', 'AAA'])
        .pattern(['AAA', 'APA', 'AAA'])
        .pattern(['AAA', 'ACA', 'AAA'])
        .set('A', api.anyOf(
            casing,
            api.anyOfItemPorts(),
            api.anyOfFluidPorts(),
            api.anyOfChemicalPorts(),
            api.anyOfEnergyInput()
        ))
        .set('P', api.block('nast_mmcr_core:ptfe_pipe_casing'))
        .set('X', api.levelSlot('nast_mmcr_core:blast_furnace_coil'))
        .controller('C')
        .build()
})
