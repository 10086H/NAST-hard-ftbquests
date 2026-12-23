ServerEvents.recipes(event => {
//
    event.remove({ output: 'appgen:singularity_generator_1k' })
    event.remove({ output: 'appgen:singularity_generator_4k' })
    event.remove({ output: 'appgen:singularity_generator_16k' })
    event.remove({ output: 'appgen:singularity_generator_64k' })
    event.remove({ output: 'appgen:singularity_generator_256k' })
    event.remove({ output: 'appgen:singularity_generator_1m' })
    event.remove({ output: 'appgen:singularity_generator_4m' })
    event.remove({ output: 'appgen:singularity_generator_16m' })
    event.remove({ output: 'appgen:singularity_generator_64m' })
    event.remove({ output: 'appgen:singularity_generator_256m' })
    event.remove({ output: 'appgen:flux_generator_1k' })
    event.remove({ output: 'appgen:generating_component_1k' })
//
    event.custom({
        type: 'ae2lt:crystal_catalyzer',
        catalyst: { item: 'appgen:ember_block' },
        catalystCount: 1,
        output: { id: 'appgen:ember_crystal', count: 1 },
        energyPerCycle: 100000,
        lightningCost: 1,
        lightningTier: 'high_voltage'
    })  // 普通模式：块→晶体

    event.custom({
        type: 'ae2lt:crystal_catalyzer',
        mode: 'dust',
        ingredients: [],
        catalyst: { item: 'appgen:ember_block' },
        catalystCount: 1,
        output: { id: 'appgen:ember_dust', count: 1 },
        energyPerCycle: 100000,
        lightningCost: 1,
        lightningTier: 'high_voltage'
    })  // 粉尘模式：块→粉，通过添加空 ingredients 数组规避 KubeJS 验证
    event.custom({
        type: 'ae2lt:overload_processing', // 过载处理工厂
        
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'appgen:ember_block' }, count: 9 },
            { ingredient: { item: 'minecraft:redstone_block' }, count: 4 },
            { ingredient: { tag: 'c:storage_blocks/silicon' }, count: 4 },
        ],
        // 配方产出
        results: [
            { id: 'appgen:origination_processor', count: 36 }
        ],
        // 需要的总能量
        totalEnergy: 400000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    });

event.shaped('appgen:singularity_generator_1k', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'bigreactors:cyanite_ingot',
        B: 'bigreactors:reinforced_reactorcasing',
        C: 'mekanism:pellet_plutonium',
        D: 'appgen:generating_component_1k',
        E: 'appgen:origination_processor'
    });
event.shaped('appgen:singularity_generator_4k', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'bigreactors:cyanite_ingot',
        B: 'bigreactors:reinforced_reactorcasing',
        C: 'appgen:singularity_generator_1k',
        D: 'appgen:generating_component_4k',
        E: 'appgen:origination_processor'
    });

event.shaped('appgen:singularity_generator_16k', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'bigreactors:blutonium_ingot',
        B: 'bigreactors:reinforced_reactorcasing',
        C: 'appgen:singularity_generator_4k',
        D: 'appgen:generating_component_16k',
        E: 'appgen:origination_processor'
    });

event.shaped('appgen:singularity_generator_64k', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'bigreactors:blutonium_ingot',
        B: 'bigreactors:reinforced_reactorcasing',
        C: 'appgen:singularity_generator_16k',
        D: 'appgen:generating_component_64k',
        E: 'appgen:origination_processor'
    });

event.shaped('appgen:singularity_generator_256k', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'bigreactors:magentite_ingot',
        B: 'bigreactors:reinforced_reactorcasing',
        C: 'appgen:singularity_generator_64k',
        D: 'appgen:generating_component_256k',
        E: 'appgen:origination_processor'
    });

event.shaped('appgen:singularity_generator_1m', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'bigreactors:magentite_ingot',
        B: 'bigreactors:reinforced_reactorcasing',
        C: 'appgen:singularity_generator_256k',
        D: 'appgen:generating_component_1m',
        E: 'appgen:origination_processor'
    });

event.shaped('appgen:singularity_generator_4m', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'bigreactors:ludicrite_ingot',
        B: 'bigreactors:reinforced_reactorcasing',
        C: 'appgen:singularity_generator_1m',
        D: 'appgen:generating_component_4m',
        E: 'appgen:origination_processor'
    });

event.shaped('appgen:singularity_generator_16m', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'bigreactors:ridiculite_ingot',
        B: 'bigreactors:reinforced_reactorcasing',
        C: 'appgen:singularity_generator_4m',
        D: 'appgen:generating_component_16m',
        E: 'appgen:origination_processor'
    });

event.shaped('appgen:singularity_generator_64m', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'bigreactors:inanite_ingot',
        B: 'bigreactors:reinforced_reactorcasing',
        C: 'appgen:singularity_generator_16m',
        D: 'appgen:generating_component_64m',
        E: 'appgen:origination_processor'
    });

event.shaped('appgen:singularity_generator_256m', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'bigreactors:insanite_ingot',
        B: 'bigreactors:reinforced_reactorcasing',
        C: 'appgen:singularity_generator_64m',
        D: 'appgen:generating_component_256m',
        E: 'appgen:origination_processor'
    });

event.shaped('appgen:flux_generator_1k', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'minecraft:iron_ingot',
        B: 'appgen:flux_cell',
        C: 'appflux:charged_redstone_block',
        D: 'appgen:generating_component_1k',
        E: 'appgen:origination_processor'
    });

event.shaped('appgen:generating_component_1k', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'minecraft:gunpowder',
        B: 'appgen:origination_processor',
        C: 'appgen:ember_crystal_charged',
    });

})
