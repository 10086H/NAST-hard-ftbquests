ServerEvents.recipes(event => {

    event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        inputFluid: {id: 'mekanismgenerators:fusion_fuel',amount: 1024000},
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'compactmekanismmachines:compact_thermal_evaporation' }, count: 1000 },
        ],
        results: [{ id: 'mmcr:distillation_plant_controller', count: 1 }],        // 配方产出
        totalEnergy: 640000000,        // 需要的总能量
        lightningCost: 1000000,        // 闪电消耗量与电压等级
        lightningTier: "extreme_high_voltage"
    });

    event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        inputFluid: {id: 'mekanismgenerators:fusion_fuel',amount: 1024000},
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'mmcr:basic_casing' }, count: 4 },
            { ingredient: { item: 'allthecompressed:antimatter_block' }, count:4 },
            { ingredient: { item: 'compactmekanismmachines:compressed_wind_generator_x532480' }, count: 1 },
        ],
        results: [{ id: 'mmcr:extreme_assembly_controller', count: 1 }],        // 配方产出
        totalEnergy: 640000000,        // 需要的总能量
        lightningCost: 1000000,        // 闪电消耗量与电压等级
        lightningTier: "extreme_high_voltage"
    });





});
