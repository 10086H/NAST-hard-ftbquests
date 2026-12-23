ServerEvents.recipes(event => {
    event.custom({type: 'ae2lt:overload_processing', // 过载工厂
        inputs: [
            {ingredient: { item: 'neoecoae:cryotheum_crystal' },count: 64},
            {ingredient: { item: 'neoecoae:energized_crystal' },count: 32},
            {ingredient: { item: 'minecraft:redstone' },count: 32},
            ], //物品输入
        inputFluid: {id: 'minecraft:water',amount: 16000},  //流体输入
        resultFluid: {id: 'neoecoae:cryotheum_solution',amount: 16000}, //流体输出
        totalEnergy: 2000000, //能量消耗
        lightningCost: 1, //电压数量
        lightningTier: 'high_voltage' //电压等级 高压，high_voltage ；极高压,extreme_high_voltage
    });

});
