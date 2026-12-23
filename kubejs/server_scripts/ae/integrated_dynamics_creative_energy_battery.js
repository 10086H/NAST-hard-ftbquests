
ServerEvents.recipes(event=>{

event.custom({type: 'ae2lt:overload_processing',        // 配方类型
        inputFluid: {id: 'mekanismgenerators:fusion_fuel',amount: 1024000},
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'integrateddynamics:energy_battery' }, count: 64 },
            { ingredient: { item: 'treeoflight:rich_energy_core' }, count:1 },
            { ingredient: { item: 'integrateddynamics:logic_director' }, count: 1000 },
        ],
        results: [{ id: 'integrateddynamics:energy_battery_creative', count: 1 }],        // 配方产出
        totalEnergy: 640000000,        // 需要的总能量
        lightningCost: 1000000,        // 闪电消耗量与电压等级
        lightningTier: "extreme_high_voltage"
    });

})

