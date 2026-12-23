MMCREvents.server(event => {
    const api = event.getAPI()
    event.createStructure('nast_mmcr_core:rolling_mill')
        .pattern("FFF", "XAX", "XAX", " B ", "   ")
        .pattern("FBF", "ADA", "A A", "BEB", " D ")
        .pattern("FCF", "XAX", "XAX", " B ", "   ")
        .set('X', api.block('nast_mmcr_core:ferromanganese_hull'))
        .set('A', api.block('minecraft:white_stained_glass'))
        .set('B', api.block('nast_mmcr_core:ferromanganese_machine_casing'))
        .set('D', api.state('minecraft:anvil[facing=east]'))
        .set('E', api.state('minecraft:piston[extended=false,facing=down]'))
        .set('F', api.anyOf(
            api.block('nast_mmcr_core:ferromanganese_hull'),
            api.anyOfItemPorts(),
            api.anyOfEnergyInput()
        ))
        .controller('C')
        .build()
})
