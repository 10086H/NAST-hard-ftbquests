ServerEvents.recipes(event => {
        event.custom({type: 'ae2lt:overload_processing', // 过载工厂
        inputs: [{ingredient: { item: 'minecraft:warden_spawn_egg' },count: 1},],  //物品输入
        inputFluid: {id: 'minecraft:water',amount: 1024000}, //流体输入
        resultFluid: {id: 'ifeu:liquid_sculk_matter',amount: 1024000}, //流体输出
        totalEnergy: 128000000,//能量消耗
        lightningCost: 1,  //电压数量
        lightningTier: 'high_voltage' //电压等级 高压，high_voltage ；极高压,extreme_high_voltage
    });

});
