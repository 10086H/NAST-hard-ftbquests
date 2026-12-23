ServerEvents.recipes(event => {
    event.custom({
        // 配方类型：必须是小写，多个单词用下划线(_)连接
        type: 'ae2lt:overload_processing',
        
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'ae2lt:electro_chime_crystal' }, count: 16 },
            { ingredient: { item: 'ae2lt:overload_singularity' }, count: 4096 },
            { ingredient: { item: 'ae2lt:overload_alloy' }, count: 2048 },
            { ingredient: { item: 'ae2lt:overload_processor' }, count: 2048 },
            { ingredient: { item: 'minecraft:netherite_block' }, count: 200},
            { ingredient: { item: 'minecraft:echo_shard' }, count: 128 },
            { ingredient: { item: 'bigreactors:energycore' }, count: 1 },
        ],
        
        // 配方产出
        results: [
            { id: 'ae2lt:lightning_collapse_matrix', count: 16 }
        ],
        
        // 需要的总能量
        totalEnergy: 1000000,
        
        // 闪电消耗量与电压等级
        lightningCost: 32767,
        lightningTier: "extreme_high_voltage"
    });
    event.custom({
        // 配方类型：必须是小写，多个单词用下划线(_)连接
        type: 'ae2lt:overload_processing',
        
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'mekanism:pellet_polonium' }, count: 1000 },
            { ingredient: { item: 'bigreactors:energycore' }, count: 4 },
        ],
        // 配方产出
        results: [{ id: 'mekanism:pellet_antimatter', count: 1 }],
        // 需要的总能量
        totalEnergy: 1000000,
        
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    });
    









});
