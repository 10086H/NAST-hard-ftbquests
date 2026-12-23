ServerEvents.recipes(event => {
    // 1. 删除所有产出人造太阳端口的默认配方
    event.remove({ output: 'mekanismsun:artificial_sun_port' });
    event.remove({ output: 'mekanismsun:supernova_alloy' }); 
    event.remove({ output: 'mekanismsun:assembler' }); 
    event.remove({ output: 'mekanismsun:supernova_control_circuit' }); 
  
    // 先灌注琥珀金制坯，再灌注氦；两步均为每次加工的总用量。
    event.custom({
        type: 'mekanism:metallurgic_infusing',
        item_input: { item: 'mekanism_extras:alloy_spectrum', count: 1 },
        chemical_input: { chemical: 'mekanismsun:electrum', amount: 40 },
        output: { id: 'kubejs:nast_spectrum_blank', count: 1 },
        per_tick_usage: false
    }).id('kubejs:metallurgic_infusing/spectrum_blank')

    event.custom({
        type: 'mekanism:metallurgic_infusing',
        item_input: { item: 'kubejs:nast_spectrum_blank', count: 1 },
        chemical_input: { chemical: 'mekanismsun:helium', amount: 100 },
        output: { id: 'mekanismsun:supernova_alloy', count: 1 },
        per_tick_usage: false
    }).id('kubejs:metallurgic_infusing/supernova_alloy')

    event.recipes.mekanismsun.assemble({
        output: { id: 'mekanismsun:supernova_control_circuit', count: 1 }, //结果物品
        // 主输入：用一个具体的物品代替标签，例如 ae2 的逻辑处理器
        main_input: { item: 'mekanism_extras:infinite_control_circuit', count: 1 },
        // 副输入：使用超新星合金（请确认物品 ID 正确）
        extra_input: { item: 'mekanismsun:supernova_alloy', count: 4 },
        // 化学品输入：保持原样
        chemical_input: { chemical: 'mekanismsun:helium', amount: 100 }
    })
//
    event.shaped('mekanismsun:assembler', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'mekanismsun:artificial_sun_casing',
        B: 'mekanism_extras:infinite_tier_installer',
        C: 'mekanismsun:artificial_sun_port'
    })
event.remove({ output: 'minecraft:bedrock',type: "mekanismsun:transmutation" });
    event.shaped('mekanismsun:transmutator', [
    'CBC',
    'BAB',
    'CBC'
], {
    A: 'mekanismsun:assembler',
    B: 'mekanismsun:supernova_control_circuit',
    C: 'enderio_evolution:stellar_alloy_block'
});
event.remove({ output: 'mekanismsun:supernova_energy_cube' });
    event.shaped('mekanismsun:supernova_energy_cube', [
    'ABA',
    'CDC',
    'ABA'
], {
    A: 'mekanismsun:supernova_alloy',
    B: 'mekanism:energy_tablet',
    C: 'enderio_evolution:stellar_alloy_ingot',
    D: 'mekanism_extras:infinite_energy_cube'
});
event.remove({ output: 'mekanismsun:supernova_induction_cell' });
    event.shaped('mekanismsun:supernova_induction_cell', [
    'ABA',
    'BCB',
    'ABA'
], {
    A: 'mekanismsun:supernova_alloy',
    B: 'mekanism_extras:infinite_induction_cell',
    C: 'mekanismsun:supernova_energy_cube',
});
event.remove({ output: 'mekanismsun:supernova_induction_provider' });
    event.shaped('mekanismsun:supernova_induction_provider', [
    'ABA',
    'BCB',
    'ABA'
], {
    A: 'mekanismsun:supernova_control_circuit',
    B: 'mekanism_extras:infinite_induction_provider',
    C: 'mekanismsun:supernova_energy_cube',
});

event.remove({ output: 'mekanismsun:alloyer' }); 
    event.shaped('mekanismsun:alloyer', [
    'ABA',
    'BCB',
    'ABA'
], {
    A: 'mekanismsun:artificial_sun_casing',
    B: 'mekanismsun:supernova_alloy',
    C: 'ironfurnaces:unobtainium_furnace',
});







    
});
