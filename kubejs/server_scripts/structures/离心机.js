MMCREvents.server(event => {
    const api = event.getAPI()
    event.createStructure('nast_mmcr_core:centrifuge')
        .pattern("AXXA    ", "AXXA    ", "AXXA    ", "AXXA    ")
        .pattern("XAAX DDD", "X BBAAAA", "X  X DDD", "X BX    ")
        .pattern("XAAXADDD", "X  XBBBA", "XB XADDD", "X  X    ")
        .pattern("AXXA DDD", "AXXAAACA", "AXXA DDD", "AXXA    ")
        .set('X', api.block('nast_mmcr_core:ferromanganese_machine_casing'))
        .set('A', api.block('nast_mmcr_core:ferromanganese_hull'))
        .set('B', api.block('nast_mmcr_core:ferromanganese_pipe_casing'))
        .set('D', api.anyOf(
            api.block('nast_mmcr_core:ferromanganese_machine_casing'),
            api.anyOfItemPorts(),
            api.anyOfFluidPorts(),
            api.anyOfEnergyInput()
        ))
        .controller('C')
        .build()
})
