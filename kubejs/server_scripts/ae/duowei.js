ServerEvents.recipes(event => {
    event.remove({ output: 'ae2lt:overload_tnt' });

    event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        inputFluid: {id: 'mekanismsun:superfluid_helium',amount: 1024000},
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'mekanism_extras:upgrade_creative' }, count: 1 },
            { ingredient: { item: 'ae2lt:tianshu_overload_main_core' }, count: 64},
            { ingredient: { item: 'ae2lt:overloaded_controller' }, count: 1024 },
        ],
        // 配方产出
        results: [{ id: 'ae2lt:tianshu_multidimensional_main_core', count: 1 }],
        // 需要的总能量
        totalEnergy: 640000000,
        // 闪电消耗量与电压等级
        lightningCost: 1000000,
        lightningTier: "extreme_high_voltage"
    });

    event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        inputFluid: {id: 'mekanismsun:superfluid_helium',amount: 1024000},
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'ae2lt:hyperdimensional_topological_lattice' }, count: 64 },
            { ingredient: { item: 'ae2lt:matter_warping_matrix_overload_main_core' }, count: 64 },
            { ingredient: { item: 'mekanism_extras:upgrade_creative' }, count: 1 },
        ],
        // 配方产出
        results: [{ id: 'ae2lt:matter_warping_matrix_multidimensional_main_core', count: 1 }],
        // 需要的总能量
        totalEnergy: 640000000,
        // 闪电消耗量与电压等级
        lightningCost: 1000000,
        lightningTier: "extreme_high_voltage"
    });
/*
    event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        inputFluid: {id: 'mekanismsun:superfluid_helium',amount: 1000},
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'minecraft:shulker_shell' }, count: 64 },
            { ingredient: { item: 'ae2lt:lightning_collapse_matrix' }, count: 64 },
        ],
        // 配方产出
        results: [{ id: 'ae2lt:floating_matter', count: 64 }],
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    });
*/
    event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        inputFluid: {id: 'mekanismsun:superfluid_helium',amount: 1000},
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'ae2lt:firmament_dust' }, count: 16 },
        ],
        // 配方产出
        results: [{ id: 'ae2lt:firmament_essence', count: 1 }],
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "extreme_high_voltage"
    });

    event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        inputFluid: {id: 'mekanismsun:superfluid_helium',amount: 4000},
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'ae2lt:overload_alloy' }, count: 4 },
            { ingredient: { item: 'ae2lt:firmament_mixture' }, count: 2 },
            { ingredient: { item: 'minecraft:netherite_scrap' }, count: 4 },
        ],
        // 配方产出
        results: [{ id: 'ae2lt:firmament_alloy_ingot', count: 1 }],
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "extreme_high_voltage"
    });





    });
