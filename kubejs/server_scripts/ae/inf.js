ServerEvents.recipes(event => {
 event.remove({output:'extendedae_plus:infinity_biginteger_cell'})


    event.custom({type: 'ae2lt:overload_processing',         // 配方类型
        // 物品输入列表
        inputs: [
{ ingredient: { item: 'gt_deco_materials:quantum_processor_mainframe' }, count: 1 },
{ ingredient: { item: 'gt_deco_materials:nano_processor_mainframe' }, count: 1 },
{ ingredient: { item: 'enderdrives:ender_storage_component_256k' }, count: 128 },
{ ingredient: { item: 'extendedae_plus:infinity_core' }, count: 1 },
{ ingredient: { item: 'neoecoae:eco_cell_component_256m' }, count: 1 }
        ],
        // 配方产出
        results: [{ id: 'neoecoae:eco_infinite_cell_component', count: 1 }],
        totalEnergy: 1000000,        // 需要的总能量
        lightningCost: 8192, // 闪电消耗量与电压等级
        lightningTier: "extreme_high_voltage"    });

event.custom({type: 'ae2lt:overload_processing',         // 配方类型
        // 物品输入列表
        inputs: [
{ ingredient: { item: 'gt_deco_materials:quantum_processor_computer' }, count: 64 },
{ ingredient: { item: 'ae2omnicells:spent_nuclear_waste_component' }, count: 64 },
{ ingredient: { item: 'gt_deco_materials:nano_processor_computer' }, count: 64 },
{ ingredient: { item: 'enderdrives:ender_storage_component_256k' }, count: 64 },
{ ingredient: { item: 'extendedae_plus:infinity_core' }, count: 64 },
{ ingredient: { item: 'neoecoae:eco_cell_component_256m' }, count: 64 }
        ],
        results: [{ id: 'ae2omnicells:creative_ae_cell_long', count: 1 }],        // 配方产出
        totalEnergy: 1000000,         // 需要的总能量
        lightningCost: 8192,         // 闪电消耗量与电压等级
        lightningTier: "extreme_high_voltage"
    });

    event.custom({type: 'ae2lt:overload_processing',         // 配方类型
        // 物品输入列表
        inputs: [
{ ingredient: { item: 'neoecoae:eco_infinite_cell_component' }, count: 64 },
{ ingredient: { item: 'ae2lt:advanced_wireless_overloaded_controller' }, count: 512 },
{ ingredient: { item: 'treeoflight:universe_in_sleeve' }, count: 1 },
        ],
        results: [{ id: 'ae2lt:infinite_storage_cell', count: 1 }],        // 配方产出
        totalEnergy: 1000000,        // 需要的总能量
        lightningCost: 32768,        // 闪电消耗量与电压等级
        lightningTier: "extreme_high_voltage"
    });
        event.custom({type: 'ae2lt:overload_processing',         // 配方类型
        // 物品输入列表
        inputs: [
{ ingredient: { item: 'extendedae_plus:infinity_core' }, count: 256 },
{ ingredient: { item: 'treeoflight:universe_in_sleeve' }, count: 1 },
{ ingredient: { item: 'extendedae_plus:lattra_crystal_block' }, count: 1000 },
        ],
        results: [{ id: 'extendedae_plus:infinity_biginteger_cell', count: 1 }],        // 配方产出
        totalEnergy: 1000000,        // 需要的总能量
        lightningCost: 65535,        // 闪电消耗量与电压等级
        lightningTier: "extreme_high_voltage"
    });
         event.custom({type: 'ae2lt:overload_processing',         // 配方类型
        // 物品输入列表
        inputs: [
{ ingredient: { item: 'gt_deco_materials:quantum_processor_mainframe' }, count: 64 },
{ ingredient: { item: 'treeoflight:universe_in_sleeve' }, count: 1 },
{ ingredient: { item: 'ae2omnicells:ender_ingot_block' }, count: 1000 },
        ],
        results: [{ id: 'ae2omnicells:creative_ae_cell_biginteger', count: 1 }],        // 配方产出
        totalEnergy: 1000000,        // 需要的总能量
        lightningCost: 655350,        // 闪电消耗量与电压等级
        lightningTier: "high_voltage"
    });

/*
event.shaped('neoecoae:eco_bulk_item_cell_housing',
    [
        'ABA',
        'BCB',
        'DDD'
    ],
    {
        A:'ae2:quartz_vibrant_glass',
        B:'ae2:sky_dust',
        C:'neoecoae:eco_item_cell_housing',
        D:'minecraft:netherite_ingot'
    }
)
*/

event.shaped('ae2:creative_energy_cell', [ //创造能源元件
    'BCB',
    'CAC',
    'BCB'
], {
    A: 'ae2lt:mysterious_cell[custom_data={CellType:1b}]',
    B: 'mekanismsun:supernova_induction_provider',          
    C: 'mekanismsun:supernova_induction_cell',       
});
 event.shaped('kubejs:lava_infinity_cell', [ //无限研究元件
        'ABA',
        'BCB',
        'DDD'
    ], {
        A: 'ae2:quartz_glass',
        B: 'productivebees:configurable_comb[productivebees:bee_type="productivebees:lava"]',
        C: 'bigger_ae2:digital_singularity_cell_component',
        D: 'minecraft:diamond',
    });
event.shaped('ae2lt:mysterious_cell[custom_data={CellType:2b}]', [ //无限极高压元件
    'BCB',
    'CAC',
    'BCB'
], {
    A: 'ae2:creative_energy_cell',
    B: 'mekanismsun:supernova_induction_cell',
    C: 'mekanismsun:supernova_induction_provider'            
});
event.recipes.draconicevolution.fusion_crafting(
    'bigger_ae2:digital_singularity_flux_storage_cell',// 输入物品
    [
        'bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell',
        'bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell',
        'mekanism_extras:infinite_induction_cell','compactmekanismmachines:compact_industrial_turbine',
        'mekanism_extras:infinite_induction_cell','compactmekanismmachines:compact_industrial_turbine',
        'mekanism_extras:infinite_induction_cell','compactmekanismmachines:compact_industrial_turbine',
        'mekanism_extras:infinite_induction_cell','compactmekanismmachines:compact_industrial_turbine',
        'bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell',
        'bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell'
    ], 
    'ae2lt:mysterious_cell[custom_data={CellType:1b}]', // 结果物品堆
    "chaotic", // 等级可以是 (draconium, wyvern, draconic, chaotic)
    2000000000, // 能量
);

event.recipes.draconicevolution.fusion_crafting(
    'ae2lt:mysterious_cell[custom_data={CellType:1b}]',// 输入物品
    [   
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
        'bigger_ae2:digital_singularity_cell_component','bigger_ae2:digital_singularity_cell_component',
    ], 
    'cell4:infinity_item_cell[custom_data={cell4item:["ae2lt:overload_crystal_block"],cell4name:"过载水晶块无限元件"}]', // 结果物品堆
    "chaotic", // 等级可以是 (draconium, wyvern, draconic, chaotic)
    2000000000, // 能量
);
event.shaped('cell4:infinity_tag_cell[custom_data={cell4blacklist:["minecraft:infested_deepslate","minecraft:infested_stone"],cell4name:"无限自然方块元件",cell4tag:["productivebees:flowers/quarry"]}]', [
    'BCB',
    'CAC',
    'BCB'
], {
    A: 'mekanism_extras:upgrade_creative',
    B: 'bigger_ae2:digital_singularity_cell_component',
    C: 'ae2omnicells:creative_ae_cell_long'            
});
event.shaped('cell4:infinity_tag_cell[custom_data={cell4name:"无限矿石元件",cell4tag:["c:ores"]}]', [
    'ABA',
    'BCB',
    'ABA'
], {
    A: 'useless_mod:advanced_alloy_furnace_block',
    B: 'ae2lt:infinite_storage_cell',    
    C: 'jdte:creative_upgrade',          
});


event.shaped('cell4:infinity_item_cell[custom_data={cell4item:["mekanism:dust_lithium"],cell4name:"无限锂元件"}]', [
    ' A ',
], {
    A: 'useless_mod:useful_ingot',     
});
event.shaped('cell4:infinity_item_cell[custom_data={cell4item:["mekanism:energy_tablet"],cell4name:"无限能量板元件"}]', [
    'AB ',
], {
    A: 'mekanism_extras:upgrade_creative',     
    B: 'mekanism:energy_tablet',     
});
event.recipes.mekanism.enriching('cell4:infinity_tag_cell[custom_data={cell4name:"无限混凝土元件",cell4tag:["c:concretes"]}]','#c:concretes')
event.shaped('kubejs:firmament_dust_infinity_cell', [ //无限苍穹粉元件
    'AAA',
    'ABA',
    'AAA'
], {
    A: 'ae2omnicells:creative_ae_cell_long',     
    B: 'ae2lt:mysterious_cell[custom_data={CellType:2b}]',     
});







});
