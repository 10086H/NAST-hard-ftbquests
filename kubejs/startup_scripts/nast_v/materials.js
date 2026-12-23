// V01 · Q39 · First vacuum pumps
StartupEvents.registry('item', event => {
    event.create('kubejs:nast_microporous_membrane').texture('nast_v:item/nast_microporous_membrane')
    event.create('kubejs:nast_precision_bearing').texture('nast_v:item/nast_precision_bearing')
    event.create('kubejs:nast_dense_tungsten_billet').texture('nast_v:item/nast_dense_tungsten_billet')
    event.create('kubejs:nast_refined_tungsten_powder').texture('nast_v:item/nast_refined_tungsten_powder')
})

StartupEvents.registry('fluid', event => {
    event.create('kubejs:nast_mineral_brine')
        .stillTexture('nast_v:block/mineral_brine_still')
        .flowingTexture('nast_v:block/mineral_brine_flow')
})
