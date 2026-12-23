ServerEvents.recipes(event => {
event.remove({ output: 'data_energistics:data_mimetic_field' });
 event.custom({type: 'data_energistics:data_reassembler',
    inputs: {
    items: [
        { item: 'data_energistics:digisidian_memorize_ingot', count: 64 },
        { item: 'data_energistics:data_framework', count: 64 },
        { item: 'ae2:drive', count: 64 },
        { item: 'mekanism_extras:infinite_planting_factory', count: 4 },
        { item: 'ae2lt:advanced_wireless_overloaded_controller', count: 8 },
        { item: 'mekanismsun:supernova_alloy', count: 4 }
      ],
      fluids: [{ fluid: 'data_energistics:data_corrosion_liquid', amount: 4200 }]},
    outputs: {items: [{ id: 'data_energistics:data_mimetic_field', count: 1 }]},
    key_input: {'#t': 'data_energistics:data_flow','#': 45000}
  });

  // 第二个配方：time_core
  event.custom({
    type: 'data_energistics:data_reassembler',
    inputs: {
      items: [
        { item: 'ae2:singularity', count: 8 },
        { item: 'minecraft:echo_shard', count: 4 },
        { item: 'minecraft:clock', count: 1 },
        { item: 'minecraft:heavy_core', count: 1 }
      ],
    fluids: [{ fluid: 'justdirethings:time_fluid_source', amount: 6400 }]},
    outputs: {items: [{ id: 'data_energistics:time_core', count: 1 }]}
  });

  // 第三个配方：无限数据水晶块元件
  event.shaped('cell4:infinity_item_cell[custom_data={cell4item:["data_energistics:data_crystal_block"],cell4name:"无限数据水晶块元件"}]',[
      'ABA',
      'BCB',
      'ABA'
],
    {
      A: 'ae2lt:mysterious_cell[custom_data={CellType:2b}]',
      B: 'data_energistics:data_ripper',
      C: 'data_energistics:budding_data_crystal_3'
    });






});
