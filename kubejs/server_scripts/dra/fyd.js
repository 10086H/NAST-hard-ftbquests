 ServerEvents.recipes(event => {    
  event.remove({ output: 'draconicevolution:reactor_stabilizer' });
  event.remove({ output: 'draconicevolution:reactor_core' });
  event.remove({ output: 'draconicevolution:reactor_injector' });

event.recipes.draconicevolution.fusion_crafting(
    'draconicevolution:reactor_prt_stab_frame',// 输入物品
[
      'draconicevolution:awakened_core', 'draconicevolution:draconic_energy_core',
      'draconicevolution:reactor_prt_rotor_full', 'draconicevolution:reactor_prt_focus_ring',
      'bigreactors:magentite_block','bigreactors:magentite_block'
    ], 
    'draconicevolution:reactor_stabilizer', // 结果物品堆
    "draconic", // 等级可以是 (draconium, wyvern, draconic, chaotic)
    20000000, // 能量
  );
event.recipes.draconicevolution.fusion_crafting(
    'bigreactors:magentite_block',// 输入物品
[
      'draconicevolution:awakened_draconium_ingot','draconicevolution:awakened_draconium_ingot',
      'draconicevolution:awakened_core','draconicevolution:draconic_energy_core',
      'draconicevolution:awakened_draconium_ingot','draconicevolution:awakened_draconium_ingot'
    ], 
    'draconicevolution:reactor_core', // 结果物品堆
    "draconic", // 等级可以是 (draconium, wyvern, draconic, chaotic)
    20000000, // 能量
  );
event.recipes.draconicevolution.fusion_crafting(
    'draconicevolution:awakened_core',// 输入物品
[
      'bigreactors:magentite_ingot','bigreactors:magentite_ingot',
      'draconicevolution:reactor_prt_in_rotor','draconicevolution:reactor_prt_in_rotor',
      'draconicevolution:reactor_prt_in_rotor','draconicevolution:reactor_prt_in_rotor',
      'bigreactors:magentite_ingot','bigreactors:magentite_ingot',
    ], 
    'draconicevolution:reactor_injector', // 结果物品堆
    "draconic", // 等级可以是 (draconium, wyvern, draconic, chaotic)
    20000000, // 能量
  );
event.recipes.draconicevolution.fusion_crafting(
    'draconicevolution:reactor_core',// 输入物品
[
      'draconicevolution:awakened_draconium_block','draconicevolution:awakened_draconium_block',
      'draconicevolution:reactor_stabilizer','draconicevolution:reactor_stabilizer',
            'draconicevolution:reactor_injector','draconicevolution:reactor_injector',
      'draconicevolution:reactor_stabilizer','draconicevolution:reactor_stabilizer',
      'draconicevolution:awakened_draconium_block','draconicevolution:awakened_draconium_block'
    ], 
    '4x draconicevolution:large_chaos_frag', // 结果物品堆
    "draconic", // 等级可以是 (draconium, wyvern, draconic, chaotic)
    20000000, // 能量
  );






});
