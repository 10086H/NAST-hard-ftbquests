ServerEvents.recipes(event => {
event.remove({ output: 'justdynathings:ticker' })

event.custom({type: 'advanced_ae:reaction',
        input_energy: 1000,  //能量
        input_fluid: {amount: 1000,ingredient: { fluid: 'minecraft:water' }},
        input_items:[
        { ingredient: { item: 'justdirethings:polymorphic_catalyst' },count: 1 },
        { ingredient: { item: 'justdirethings:time_crystal' },count: 1 }
],
        output: {
            "#": 1000,               // ① 产出数量，单位 mB
            "#t": "ae2:f",          // ② 声明产出类型为流体
            "id": "justdirethings:time_fluid_source"  // ③ 产出流体ID
        }
    });

    event.custom({type: 'ae2lt:overload_processing',
        inputs: [
        {ingredient: { item: 'justdirethings:polymorphic_catalyst' },count: 64}, 
        {ingredient: { item: 'justdirethings:time_crystal' },count: 64}
        ],
        inputFluid: {id: 'minecraft:water',amount: 64000}, //流体输入
        resultFluid: {id: 'justdirethings:time_fluid_source',amount: 64000}, //流体输出
        totalEnergy: 20000,
        lightningCost: 1,
        lightningTier: 'high_voltage'
    });
    event.shaped('justdirethings:time_crystal_budding_block', [
        ' A ',
    ], {
        A: 'justdirethings:time_crystal_block',
    });

    event.shaped('justdynathings:ticker', [
        'ABA',
        'CDC',
        'ACA'
    ], {
        A: 'justdirethings:eclipsealloy_block',
        B: 'mekanismsun:supernova_alloy',
        C: 'minecraft:redstone_block',
        D: 'jdte:extended_time_accelerator',
    });







});
