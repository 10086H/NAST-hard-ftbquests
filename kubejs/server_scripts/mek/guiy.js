// 监听服务器配方事件（KubeJS 标准入口）
ServerEvents.recipes(event => {
 // 调用 Mekanism Sun 模组的合金炉配方注册方法
    event.recipes.mekanismsun.alloying({
        // ====== 成品（输出）定义 ======
        output: { 
            id: 'mekanism_extras:naquadah_ore',   // 输出物品的注册
            count: 1                              // 每次合成产出的数量
        },
        // ====== 主输入物品（主材料） ======
        main_input: { 
            item: 'ae2cs:silicon_block',          // 主材料的物品 
            count: 1                              // 每次消耗的数量
        },
        // ====== 附加输入物品（辅料/催化剂） ======
        extra_input: { 
            item: 'minecraft:deepslate',          // 辅料的物品
            count: 4                              // 每次消耗的数量
        },
        // ====== 气体输入（化学燃料/反应剂） ======
        chemical_input: { 
            chemical: 'mekanismsun:helium',       // 气体的注册 ID（氦气，来自 Mekanism Sun）
            amount: 100                           // 消耗的气体量（单位：mB，即 100 毫桶）
        }
});
 // 调用 Mekanism Sun 模组的合金炉配方注册方法
    event.recipes.mekanismsun.alloying({
        // ====== 成品（输出）定义 ======
        output: { 
            id: 'mekanism_extras:end_naquadah_ore',   // 输出物品的注册
            count: 1                              // 每次合成产出的数量
        },
        // ====== 主输入物品（主材料） ======
        main_input: { 
            item: 'ae2cs:silicon_block',          // 主材料的物品 
            count: 1                              // 每次消耗的数量
        },
        // ====== 附加输入物品（辅料/催化剂） ======
        extra_input: { 
            item: 'minecraft:end_stone',          // 辅料的物品
            count: 4                              // 每次消耗的数量
        },
        // ====== 气体输入（化学燃料/反应剂） ======
        chemical_input: { 
            chemical: 'mekanismsun:helium',       // 气体的注册 ID（氦气，来自 Mekanism Sun）
            amount: 100                           // 消耗的气体量（单位：mB，即 100 毫桶）
        }
});










});
