ServerEvents.recipes(event => {
    event.remove({output:'jdte:extended_time_accelerator'})


    event.custom({type: 'ae2lt:overload_processing',         // 配方类型
        // 物品输入列表
        inputs: [
{ ingredient: { item: 'extendedae_plus:assembler_matrix_speed_plus' }, count: 64 },
{ ingredient: { item: 'advanced_ae:quantum_multi_threader' }, count: 16 },
{ ingredient: { item: 'extendedae_plus:infinity_core' }, count: 1 },
{ ingredient: { item: 'jdte:advanced_time_accelerator' }, count: 256 }

        ],
        // 配方产出
        results: [{ id: 'jdte:extended_time_accelerator', count: 1 }],
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 8192,
        lightningTier: "extreme_high_voltage"
    });
});
