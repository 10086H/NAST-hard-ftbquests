// R01 · 独立中间物料，不使用通用粉、锭标签。
StartupEvents.registry('item', event => {
    event.create('kubejs:nast_titanium_concentrate').texture('nast_r01:item/nast_titanium_concentrate')
    event.create('kubejs:nast_titanium_dioxide').texture('nast_r01:item/nast_titanium_dioxide')
    event.create('kubejs:nast_titanium_sponge').texture('nast_r01:item/nast_titanium_sponge')
    event.create('kubejs:nast_tungsten_concentrate').texture('nast_r01:item/nast_tungsten_concentrate')
    event.create('kubejs:nast_tungsten_trioxide').texture('nast_r01:item/nast_tungsten_trioxide')
    event.create('kubejs:nast_green_tungsten_compact').texture('nast_r01:item/nast_green_tungsten_compact')
})
