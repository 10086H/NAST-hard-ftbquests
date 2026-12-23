ServerEvents.recipes(event => {
    for (let i = 1; i <= 9; i++) {
        event.smelting(
            `allthecompressed:glass_${i}x`,   // 输出：glass_1x ~ glass_9x
            `allthecompressed:sand_${i}x`,    // 输入：sand_1x ~ sand_9x
            1.0,                              // 经验值（可统一调整）
            200                               // 烧制时间 200 tick（10秒）
        );
    }
});


ServerEvents.recipes(event => {
    // 1. 原石 -> 沙砾 (1x ~ 9x)
    for (let i = 1; i <= 9; i++) {
        event.recipes.mekanism.crushing(
            `allthecompressed:gravel_${i}x`,
            `allthecompressed:cobblestone_${i}x`
        );
    }

    // 2. 沙砾 -> 沙子 (1x ~ 9x)
    for (let i = 1; i <= 9; i++) {
        event.recipes.mekanism.crushing(
            `allthecompressed:sand_${i}x`,
            `allthecompressed:gravel_${i}x`
        );
    }

    // 3. 沙子 -> 硅块 (1x ~ 9x)
    for (let i = 1; i <= 9; i++) {
        event.recipes.mekanism.crushing(
            `allthecompressed:silicon_block_${i}x`,
            `allthecompressed:sand_${i}x`
        );
    }
});
