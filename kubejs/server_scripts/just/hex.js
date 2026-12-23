ServerEvents.recipes(event => {
    event.remove({ output: 'jdte:creative_upgrade' });
event.custom({type: 'draconicevolution:fusion_crafting',

        catalyst: {item: 'bigger_ae2:digital_singularity_flux_storage_cell'},  //主要输入物品 
        ingredients: [
            {consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'mekanismsun:supernova_alloy'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'mekanismsun:supernova_alloy'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'mekanismsun:supernova_alloy'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'mekanismsun:supernova_alloy'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
            {consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},{consume: true,ingredient: { item:'enderio_evolution:stellar_alloy_block'}},
        ],
        result: {count: 1,id: 'jdte:creative_upgrade'},
        techLevel: 'draconic', // 等级可以是 (draconium, wyvern, draconic, chaotic)
        totalEnergy: 5000000000000000000 // 结果物品堆
    });


});
