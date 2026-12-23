MMCREvents.server(event => {
    // 将你需要的所有水晶 ID 放进数组
    const crystals = [
        'ae2:certus_quartz_crystal',
        'ae2:charged_certus_quartz_crystal',
        'ae2:fluix_crystal',
        'neoecoae:energized_crystal',
        'neoecoae:energized_fluix_crystal',
        'appgen:ember_crystal',
        'ae2lt:overload_crystal'
    ]

    // 循环批量注册配方
    crystals.forEach(crystalId => {
        // 生成干净的配方路径 ID，防止出现多个冒号导致的报错
        const cleanId = crystalId.replace(':', '_')
        
        new MachineRecipeBuilderJS(`mmcr:${cleanId}`)
            .recipePool("mmcr:new_age_crystal_catalysis_factory")
            .tickTime(20)
            .maxThreads(1)                                        // 线程
            .notConsumableItemInput(crystalId, 1)                 // 不消耗催化剂（每种水晶各自作为催化剂）
            .fluidInput("minecraft:water", 1000000)               // 消耗 1000 桶水
            .itemOutput(crystalId, 16777216)                    // 方案 B 试调：每批 2^24 个
            .energyPerTick(1000000000)                           // 耗电
            .build()
    })
});
