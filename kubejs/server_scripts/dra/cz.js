ServerEvents.recipes(event => {
event.shaped('kubejs:fake_creative_op_capacitor', [
    'BCB',
    'CAC',
    'BCB'
], {
    A: 'mekanismsun:artificial_sun_port',
    B: 'ae2:creative_energy_cell',          
    C: 'ae2lt:mysterious_cell[custom_data={CellType:2b}]',       
});
event.recipes.draconicevolution.fusion_crafting(
    'kubejs:fake_creative_op_capacitor',
[
    'jdte:creative_upgrade','jdte:creative_upgrade','jdte:creative_upgrade','jdte:creative_upgrade',
    'jdte:creative_upgrade','jdte:creative_upgrade','jdte:creative_upgrade','jdte:creative_upgrade',
    'ae2lt:infinite_storage_cell','ae2lt:tianshu_multidimensional_main_core',
    'ae2lt:infinite_storage_cell','ae2lt:matter_warping_matrix_multidimensional_main_core',
    'ae2lt:infinite_storage_cell','ae2lt:tianshu_multidimensional_main_core',
    'ae2lt:infinite_storage_cell','ae2lt:matter_warping_matrix_multidimensional_main_core',
    'jdte:creative_upgrade','jdte:creative_upgrade','jdte:creative_upgrade','jdte:creative_upgrade',
    'jdte:creative_upgrade','jdte:creative_upgrade','jdte:creative_upgrade','jdte:creative_upgrade',
], 
   'draconicevolution:creative_op_capacitor', // 结果物品堆
    "chaotic", // 等级可以是 (draconium, wyvern, draconic, chaotic)
    2000000000, // 能量
);




});
