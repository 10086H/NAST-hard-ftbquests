// 监听配方修改事件
ServerEvents.recipes(event => {
event.remove({ output: 'entangled:block' });
event.remove({ output: 'logisticsnetworks:logistics_node' });
    event.shaped('logisticsnetworks:logistics_node', [
    'BCB',
    'DAD',
    'BCB'
], {
    A: 'extendedae:wireless_connect',
    B: 'mekanism:alloy_atomic',          
    C: 'mekanism:teleportation_core',       
    D: 'ae2:me_p2p_tunnel',
});
    event.shaped('entangled:block', [
    'BCB',
    'DAD',
    'BCB'
], {
    A: 'extendedae:wireless_connect',
    B: 'ae2:fluix_smart_dense_cable',          
    C: 'mekanism:teleportation_core',       
    D: 'ae2:me_p2p_tunnel',
});








});
