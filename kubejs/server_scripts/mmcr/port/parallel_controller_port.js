ServerEvents.recipes(event => {
event.remove({ output: 'mmcr:parallel_controller_normal' })
    event.remove({ output: 'mmcr:parallel_controller_plus' })
    event.remove({ output: 'mmcr:parallel_controller_reinforced' })
    event.remove({ output: 'mmcr:parallel_controller_pro' })
    event.remove({ output: 'mmcr:parallel_controller_elite' })
    event.remove({ output: 'mmcr:parallel_controller_fantasy' })
    event.remove({ output: 'mmcr:parallel_controller_max' })
    event.remove({ output: 'mmcr:parallel_controller_ultimate' })
    event.remove({ output: 'mmcr:thread_disperser' })
   event.shaped(Item.of('mmcr:parallel_controller_normal',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'extendedae_plus:4x_crafting_accelerator',
    B: 'mmcr:modularium',
    C: 'mmcr:basic_casing',
    D:'minecraft:diamond'
  });
   event.shaped(Item.of('mmcr:parallel_controller_plus',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'extendedae_plus:16x_crafting_accelerator',
    B: 'mmcr:modularium',
    C: 'mmcr:basic_casing',
    D:'minecraft:diamond'
  });
   event.shaped(Item.of('mmcr:parallel_controller_reinforced',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'extendedae_plus:64x_crafting_accelerator',
    B: 'mmcr:modularium',
    C: 'mmcr:basic_casing',
    D:'minecraft:diamond'
  });
   event.shaped(Item.of('mmcr:parallel_controller_pro',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'extendedae_plus:256x_crafting_accelerator',
    B: 'mmcr:modularium',
    C: 'mmcr:basic_casing',
    D:'minecraft:diamond'
  });
   event.shaped(Item.of('mmcr:parallel_controller_elite',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'extendedae_plus:1024x_crafting_accelerator',
    B: 'mmcr:modularium',
    C: 'mmcr:basic_casing',
    D:'minecraft:diamond'
  });
   event.shaped(Item.of('mmcr:parallel_controller_fantasy',1), 
  [
    'AAA',
    'BCB', 
    'DBD'
  ],
  {
    A: 'neoecoae:crafting_parallel_core_l9',
    B: 'mmcr:modularium',
    C: 'mmcr:basic_casing',
    D:'minecraft:diamond'
  });

    event.custom({type: 'ae2lt:overload_processing', // 过载处理工厂
        inputs: [                                    // 物品输入列表
            { ingredient: { item: 'neoecoae:crafting_parallel_core_l9' }, count: 16 },
            { ingredient: { item: 'mmcr:basic_casing' }, count: 4 },
            { ingredient: { item: 'minecraft:redstone_block' }, count: 4 },
        ],
        results: [{ id: 'mmcr:parallel_controller_max', count: 1 }],        // 配方产出
        totalEnergy: 400000,         // 需要的总能量
        lightningCost: 1,            // 闪电消耗量与电压等级
        lightningTier: "high_voltage"
    });

   event.shaped(Item.of('mmcr:parallel_controller_ultimate',1), 
  [
    'ABA',
    'BCB', 
    'ADA'
  ],
  {
    A: 'minecraft:redstone_block',
    B: 'mmcr:parallel_controller_max',
    C: 'mmcr:parallel_controller_max',
    D: 'neoecoae:crafting_high_energy_network_switch'
  });

   event.shaped(Item.of('mmcr:thread_disperser',4), 
  [
    'ABA',
    'BCB', 
    'DDD'
  ],
  {
    A: 'minecraft:diamond',
    B: 'minecraft:gold_ingot',
    C: 'neoecoae:computation_threading_core_l4',
    D: 'mmcr:modularium',
  });













});
