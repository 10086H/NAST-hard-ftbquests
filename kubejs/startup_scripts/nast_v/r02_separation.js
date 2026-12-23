// R02 · 铂精矿、两种稀土中间物和共用浸出液
StartupEvents.registry('item', event => {
    event.create('kubejs:nast_platinum_concentrate').texture('nast_r02:item/nast_platinum_concentrate')
    event.create('kubejs:nast_neodymium_chloride').texture('nast_r02:item/nast_neodymium_chloride')
    event.create('kubejs:nast_yttrium_oxide').texture('nast_r02:item/nast_yttrium_oxide')
})

StartupEvents.registry('fluid', event => {
    event.create('kubejs:nast_rare_earth_leachate')
        .stillTexture('nast_r02:block/rare_earth_leachate_still')
        .flowingTexture('nast_r02:block/rare_earth_leachate_flow')
})
