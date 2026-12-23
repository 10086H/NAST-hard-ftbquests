ServerEvents.recipes(event => {
  event.remove({ output: 'mmcr:item_input_bus_small' })
  event.remove({ output: 'mmcr:item_input_bus' })
  event.remove({ output: 'mmcr:item_input_bus_reinforced' })
  event.remove({ output: 'mmcr:item_input_bus_big' })
  event.remove({ output: 'mmcr:item_input_bus_huge' })
  event.remove({ output: 'mmcr:item_input_bus_ludicrous' })
  event.remove({ output: 'mmcr:extended_item_input_bus_basic' })//
  event.remove({ output: 'mmcr:extended_item_input_bus_advanced' })
  event.remove({ output: 'mmcr:extended_item_input_bus_reinforced' })
  event.remove({ output: 'mmcr:extended_item_input_bus_ultimate' })
   event.shaped(Item.of('mmcr:item_input_bus_small',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'minecraft:hopper',
    B: 'minecraft:copper_ingot',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
  });
   event.shaped(Item.of('mmcr:item_input_bus',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'minecraft:hopper',
    B: 'minecraft:iron_ingot',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
  });

   event.shaped(Item.of('mmcr:item_input_bus_reinforced',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'minecraft:hopper',
    B: 'mmcr:modularium',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
  });

   event.shaped(Item.of('mmcr:item_input_bus_big',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'minecraft:hopper',
    B: 'minecraft:gold_ingot',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
  });

   event.shaped(Item.of('mmcr:item_input_bus_huge',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'minecraft:hopper',
    B: 'minecraft:diamond',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
  });

   event.shaped(Item.of('mmcr:item_input_bus_ludicrous',1), 
  [
    ' A ',
    'BCB', 
    'DBD'
  ],
  {
    A: 'minecraft:hopper',
    B: 'minecraft:diamond_block',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
  });

 event.shaped(Item.of('mmcr:extended_item_input_bus_basic',1), 
  [
    'AB ','   ', '   '
  ],
  {
    A: 'mekanism_extras:absolute_bin',
    B: 'mmcr:item_input_bus_reinforced',
  });
 event.shaped(Item.of('mmcr:extended_item_input_bus_advanced',1), 
  [
    'AB ','   ', '   '
  ],
  {
    A: 'mekanism_extras:supreme_bin',
    B: 'mmcr:item_input_bus_big',
  });
 event.shaped(Item.of('mmcr:extended_item_input_bus_reinforced',1), 
  [
    'AB ','   ', '   '
  ],
  {
    A: 'mekanism_extras:cosmic_bin',
    B: 'mmcr:item_input_bus_huge',
  });
 event.shaped(Item.of('mmcr:extended_item_input_bus_ultimate',1), 
  [
    'AB ','   ', '   '
  ],
  {
    A: 'mekanism_extras:infinite_bin',
    B: 'mmcr:item_input_bus_ludicrous',
  });
  
// ========== 移除原有输出总线配方 ==========
event.remove({ output: 'mmcr:item_output_bus_small' })
event.remove({ output: 'mmcr:item_output_bus' })
event.remove({ output: 'mmcr:item_output_bus_reinforced' })
event.remove({ output: 'mmcr:item_output_bus_big' })
event.remove({ output: 'mmcr:item_output_bus_huge' })
event.remove({ output: 'mmcr:item_output_bus_ludicrous' })
event.remove({ output: 'mmcr:extended_item_output_bus_basic' })
event.remove({ output: 'mmcr:extended_item_output_bus_advanced' })
event.remove({ output: 'mmcr:extended_item_output_bus_reinforced' })
event.remove({ output: 'mmcr:extended_item_output_bus_ultimate' })

// ========== 添加新的输出总线配方 ==========
// 基础输出总线（第一行与第三行互换）
event.shaped(Item.of('mmcr:item_output_bus_small', 1), [
    'DBD',
    'BCB',
    ' A '
], {
    A: 'minecraft:hopper',
    B: 'minecraft:copper_ingot',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
});

event.shaped(Item.of('mmcr:item_output_bus', 1), [
    'DBD',
    'BCB',
    ' A '
], {
    A: 'minecraft:hopper',
    B: 'minecraft:iron_ingot',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
});

event.shaped(Item.of('mmcr:item_output_bus_reinforced', 1), [
    'DBD',
    'BCB',
    ' A '
], {
    A: 'minecraft:hopper',
    B: 'mmcr:modularium',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
});

event.shaped(Item.of('mmcr:item_output_bus_big', 1), [
    'DBD',
    'BCB',
    ' A '
], {
    A: 'minecraft:hopper',
    B: 'minecraft:gold_ingot',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
});

event.shaped(Item.of('mmcr:item_output_bus_huge', 1), [
    'DBD',
    'BCB',
    ' A '
], {
    A: 'minecraft:hopper',
    B: 'minecraft:diamond',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
});

event.shaped(Item.of('mmcr:item_output_bus_ludicrous', 1), [
    'DBD',
    'BCB',
    ' A '
], {
    A: 'minecraft:hopper',
    B: 'minecraft:diamond_block',
    C: 'mmcr:basic_casing',
    D: '#c:chests/wooden'
});

// 扩展输出总线（第一行与第三行互换，原第一行 'AB ' 变为第三行）
event.shaped(Item.of('mmcr:extended_item_output_bus_basic', 1), [
    '   ',
    '   ',
    'AB '
], {
    A: 'mekanism_extras:absolute_bin',
    B: 'mmcr:item_output_bus_reinforced'
});

event.shaped(Item.of('mmcr:extended_item_output_bus_advanced', 1), [
    '   ',
    '   ',
    'AB '
], {
    A: 'mekanism_extras:supreme_bin',
    B: 'mmcr:item_output_bus_big'
});

event.shaped(Item.of('mmcr:extended_item_output_bus_reinforced', 1), [
    '   ',
    '   ',
    'AB '
], {
    A: 'mekanism_extras:cosmic_bin',
    B: 'mmcr:item_output_bus_huge'
});

event.shaped(Item.of('mmcr:extended_item_output_bus_ultimate', 1), [
    '   ',
    '   ',
    'AB '
], {
    A: 'mekanism_extras:infinite_bin',
    B: 'mmcr:item_output_bus_ludicrous'
});






});
