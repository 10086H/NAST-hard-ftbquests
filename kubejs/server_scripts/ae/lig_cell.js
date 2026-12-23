ServerEvents.recipes(event => {
    event.remove({ output: 'ae2lt:overload_tnt' });
    event.custom({
        // 配方类型
        type: 'ae2lt:overload_processing',
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'ae2lt:overload_processor' }, count: 18 },
            { ingredient: { item: 'ae2lt:overload_crystal_block' }, count: 9 },
            { ingredient: { item: 'minecraft:redstone_block' }, count: 9 },
        ],
        // 配方产出
        results: [{ id: 'ae2lt:lightning_cell_component_i', count: 18 }],
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 4,
        lightningTier: "high_voltage"
    });
    event.custom({
        // 配方类型
        type: 'ae2lt:overload_processing',
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'ae2lt:lightning_cell_component_i' }, count: 18 },
            { ingredient: { item: 'ae2lt:overload_crystal_block' }, count: 9 },
            { ingredient: { item: 'minecraft:redstone_block' }, count: 9 },
        ],
        // 配方产出
        results: [{ id: 'ae2lt:lightning_cell_component_ii', count: 18 }],
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 8,
        lightningTier: "high_voltage"
    });
    event.custom({
        // 配方类型
        type: 'ae2lt:overload_processing',
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'ae2lt:lightning_cell_component_ii' }, count: 18 },
            { ingredient: { item: 'ae2lt:overload_crystal_block' }, count: 9 },
            { ingredient: { item: 'minecraft:redstone_block' }, count: 9 },
        ],
        // 配方产出
        results: [{ id: 'ae2lt:lightning_cell_component_iii', count: 18 }],
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 16,
        lightningTier: "high_voltage"
    });
    event.custom({
        // 配方类型
        type: 'ae2lt:overload_processing',
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'ae2lt:lightning_cell_component_iii' }, count: 18 },
            { ingredient: { item: 'ae2lt:overload_crystal_block' }, count: 9 },
            { ingredient: { item: 'minecraft:redstone_block' }, count: 9 },
        ],
        // 配方产出
        results: [{ id: 'ae2lt:lightning_cell_component_iv', count: 18 }],
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 32,
        lightningTier: "high_voltage"
    });
    event.custom({
        // 配方类型
        type: 'ae2lt:overload_processing',
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'ae2lt:lightning_cell_component_iv' }, count: 18 },
            { ingredient: { item: 'ae2lt:overload_crystal_block' }, count: 9 },
            { ingredient: { item: 'minecraft:redstone_block' }, count: 9 },
        ],
        // 配方产出
        results: [{ id: 'ae2lt:lightning_cell_component_v', count: 18 }],
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 64,
        lightningTier: "high_voltage"
    });

    event.shaped('ae2lt:overload_tnt', [
        'A  ',
    ], {
        A: 'ae2lt:mysterious_cell[custom_data={CellType:1b}]',
    });









    });
