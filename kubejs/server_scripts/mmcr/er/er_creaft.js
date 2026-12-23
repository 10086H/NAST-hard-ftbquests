ServerEvents.recipes(event => {

    event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'bigreactors:reprocessorcontroller' }, count: 8 },
            { ingredient: { item: 'bigreactors:reprocessorcasing' }, count: 64},
        ],
        results: [{ id: 'mmcr:in-process_plant_controller_controller', count: 1 }],        // 配方产出
        totalEnergy: 640000000,        // 需要的总能量
        lightningCost: 1000000,        // 闪电消耗量与电压等级
        lightningTier: "extreme_high_voltage"
    });

    event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'bigreactors:fluidizercontroller' }, count: 8 },
            { ingredient: { item: 'bigreactors:fluidizercasing' }, count: 64},
        ],
        results: [{ id: 'mmcr:flow_chemical_plant_controller_controller', count: 1 }],        // 配方产出
        totalEnergy: 640000000,        // 需要的总能量
        lightningCost: 1000000,        // 闪电消耗量与电压等级
        lightningTier: "extreme_high_voltage"
    });

    event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        inputFluid: {id: 'mekanismgenerators:fusion_fuel',amount: 1024000},
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'bigreactors:reinforced_reactorcontroller' }, count: 8 },
            { ingredient: { item: 'bigreactors:reinforced_reactorcasing' }, count: 64},
        ],
        results: [{ id: 'mmcr:fission_reactor_controller_controller', count: 1 }],        // 配方产出
        totalEnergy: 640000000,        // 需要的总能量
        lightningCost: 1000000,        // 闪电消耗量与电压等级
        lightningTier: "extreme_high_voltage"
    });






});
