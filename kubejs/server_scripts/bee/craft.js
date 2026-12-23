    ServerEvents.recipes(event => {
    // ---------- 工作台合成配方（保持不变） ----------
    // 产出：蜂蜜块（使用4个 mysticalagriculture 的蜂蜜精华）
    event.shaped('minecraft:honey_block', [
        'AA ',
        'AA '
    ], {
        A: 'mysticalagriculture:honey_essence'
    });

    // 产出：自定义蜜蜂合成机器
    event.shaped('mbd2:bee_craft', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'mekanism:ingot_steel',
        B: '#c:gears/netherite',
        C: 'industrialforegoing:machine_frame_simple'
    });

    // 产出：普通蜜蜂刷怪蛋
    event.shaped('minecraft:bee_spawn_egg', [
        'ABC'
    ], {
        A: 'minecraft:beehive',
        B: 'productivebees:honey_treat',
        C: 'productivebees:bee_cage'
    });

    event.shaped('productivebees:honey_treat[productivebees:gene_group_list=[{attribute:"temper",purity:100,value:"temper.passive"},{attribute:"endurance",purity:100,value:"endurance.strong"},{attribute:"productivity",purity:100,value:"productivity.very_high"},{attribute:"behavior",purity:100,value:"behavior.metaturnal"},{attribute:"weather_tolerance",purity:100,value:"weather_tolerance.any"}]]', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'productivelib:upgrade_gene_sampler',
        B: 'productivelib:upgrade_productivity_4',
        C: 'productivebees:honey_treat'
    });
/*
    event.shaped('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:myriadcreations"}]', [
    'AAA',
    'ABA',
    'AAA',
], {
    A: 'minecraft:bee_spawn_egg',
    B: 'useless_mod:advanced_alloy_furnace_block',
    })
*/







});
