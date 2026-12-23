ServerEvents.recipes(event => {
    // 黄黑木匠蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:dark_oak_wood_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_yellow_black_carpenter_bee');

    // 树脂蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spruce_wood_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_resin_bee');

    // 绿木匠蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:oak_wood_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_green_carpenter_bee');

    // 蓝带蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:acacia_wood_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_blue_banded_bee');

    // 石匠蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:stone_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_mason_bee');

    // 挖掘蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:gravel_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_digger_bee');

    // 切叶蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:coarse_dirt_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_leafcutter_bee');

    // 巧克力蜂（可配置）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:sand_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:chocolate"}]');

    // 灰烬洞穴怪蛋（4输入）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:coarse_dirt_nest')
        .inputItems('1x productivebees:gravel_nest')
        .inputItems('1x productivebees:sand_nest')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_ashy_mining_bee');

    // 汗蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:snow_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_sweat_bee');

    // 芦苇蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:sugar_cane_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_reed_bee');

    // 史莱姆蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:slimy_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:slimy"}]');

    // 发光蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:glowstone_nest')
        .inputItems('1x minecraft:glowstone')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:glowing"}]');

    // 幽灵蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:soul_sand_nest')
        .inputItems('1x minecraft:ghast_tear')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:ghostly"}]');

    // 水晶蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:nether_quartz_nest')
        .inputItems('1x minecraft:quartz_block')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:crystalline"}]');

    // 末影蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:end_stone_nest')
        .inputItems('1x minecraft:popped_chorus_fruit')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:ender"}]');

    // 岩浆蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:nether_brick_nest')
        .inputItems('1x minecraft:magma_cream')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:magmatic"}]');

    // 龙蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:dragon_egg_hive')
        .inputItems('1x minecraft:dragon_breath')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:draconic"}]');

    // 水蜂（4输入）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x minecraft:water_bucket')
        .inputItems('1x minecraft:fishing_rod')
        .inputItems('1x productivebees:bee_cage')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:water"}]');

    // 锂蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:water"}]')
        .inputItems('1x mekanism:lithium_bucket')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:lithium"}]');

    // 盐蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x minecraft:bee_spawn_egg')
        .inputItems('1x mekanism:salt')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:salty"}]');

    // 骷髅蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x minecraft:bee_spawn_egg')
        .inputItems('1x minecraft:bone')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:skeletal"}]');

    // 凋零蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:skeletal"}]')
        .inputItems('1x minecraft:wither_rose')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:withered"}]');

    // 红石蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:glowing"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:chocolate"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:redstone"}]');

    // 青金石蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:redstone"}]')
        .inputItems('1x productivebees:spawn_egg_blue_banded_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:lapis"}]');

    // 钻石蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:lapis"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:ender"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:diamond"}]');

    // 下界合金蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:diamond"}]')
        .inputItems('1x minecraft:netherite_block')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:netherite"}]');

    // atm（Allthemodium）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:netherite"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:withered"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:allthemodium"}]');

    // 振金蜂（Vibranium）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:netherite"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:draconic"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:vibranium"}]');

    // 难得素蜂（Unobtainium，4输入）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:allthemodium"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:vibranium"}]')
        .inputItems('1x allthemodium:allthemodium_plate')
        .inputItems('1x allthemodium:vibranium_plate')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:unobtainium"}]');

    // 染料蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:lapis"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:skeletal"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_dye_bee');

    // 伐木蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_yellow_black_carpenter_bee')
        .inputItems('1x productivebees:spawn_egg_green_carpenter_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_lumber_bee');

    // 牧场蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_lumber_bee')
        .inputItems('1x productivebees:spawn_egg_sweat_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_rancher_bee');

    // 塑料蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_resin_bee')
        .inputItems('1x productivebees:spawn_egg_lumber_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:plastic"}]');

    // 游牧蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_ashy_mining_bee')
        .inputItems('1x minecraft:beehive')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_nomad_bee');

    // 烈焰蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:magmatic"}]')
        .inputItems('1x productivebees:spawn_egg_nomad_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:blazing"}]');

    // 繁荣蜂（Mystical Agriculture）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:crystalline"}]')
        .inputItems('1x mysticalagriculture:prosperity_block')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:prosperity"}]');

    // 铁蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:crystalline"}]')
        .inputItems('1x productivebees:spawn_egg_ashy_mining_bee')
        .inputItems('1x minecraft:iron_ingot')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:iron"}]');

    // 金蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:crystalline"}]')
        .inputItems('1x productivebees:spawn_egg_mason_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:gold"}]');

    // 熔岩蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:magmatic"}]')
        .inputItems('1x minecraft:lava_bucket')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:lava"}]');

    // 黑曜石蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:lava"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:water"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:obsidian"}]');

    // 丝质蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_reed_bee')
        .inputItems('1x productivebees:spawn_egg_resin_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:silky"}]');

    // 绿宝石蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:diamond"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:slimy"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:emerald"}]');

    // 幽匿蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_digger_bee')
        .inputItems('1x minecraft:sculk')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:sculk"}]');

    // 源核铁蜂（JustDireThings Tier1）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x justdirethings:gooblock_tier1')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:iron"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:ferricore"}]');

    // 烈焰金蜂（JustDireThings Tier2）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x justdirethings:gooblock_tier2')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:gold"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:blazegold"}]');

    // 苍穹晶蜂（JustDireThings Tier3）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x justdirethings:gooblock_tier3')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:diamond"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:celestigem"}]');

    // 蚀空合金蜂（JustDireThings Tier4）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x justdirethings:gooblock_tier4')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:netherite"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:eclipsealloy"}]');

    // 空间蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:crystalline"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:ender"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:spacial"}]');

    // 福鲁伊克斯蜂（AE2）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x ae2:fluix_pearl')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:spacial"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:fluix"}]');

    // 煤炭蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:magmatic"}]')
        .inputItems('1x productivebees:spawn_egg_leafcutter_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:coal"}]');

    // 钨蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:ender"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:coal"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:tungsten"}]');

    // 锡蜂（无 honey_treat）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:crystalline"}]')
        .inputItems('1x productivebees:spawn_egg_ashy_mining_bee')
        .inputItems('1x mekanism:ingot_tin')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:tin"}]');

    // 银蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:iron"}]')
        .inputItems('1x productivebees:spawn_egg_mason_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:silver"}]');

    // 银金蜂（Electrum）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:gold"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:silver"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:electrum"}]');

    // 铜蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_ashy_mining_bee')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:crystalline"}]')
        .inputItems('1x minecraft:copper_ingot')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:copper"}]');

    // 青铜蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:copper"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:tin"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:bronze"}]');

    // 铝蜂（无 honey_treat）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:crystalline"}]')
        .inputItems('1x productivebees:spawn_egg_ashy_mining_bee')
        .inputItems('1x #c:ingots/aluminum')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:aluminum"}]');

    // 钢蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:iron"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:coal"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:steel"}]');

    // 霓虹杜鹃蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_blue_banded_bee')
        .inputItems('1x minecraft:beehive')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_neon_cuckoo_bee');

    // 锇蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:iron"}]')
        .inputItems('1x productivebees:spawn_egg_neon_cuckoo_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:osmium"}]');

    // 粉红史莱姆蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:slimy"}]')
        .inputItems('1x industrialforegoing:pink_slime')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:pink_slimy"}]');

    // 以太气体蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:pink_slimy"}]')
        .inputItems('1x industrialforegoing:ether_gas_bucket')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:ether_gas"}]');

    // 苦力怕蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x minecraft:bee_spawn_egg')
        .inputItems('1x minecraft:tnt')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_creeper_bee');

    // 萤石蜂（Fluorite）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:diamond"}]')
        .inputItems('1x mekanism:block_fluorite')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:fluorite"}]');

    // 放射性蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:iron"}]')
        .inputItems('1x productivebees:spawn_egg_creeper_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:radioactive"}]');

    // 铅蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:iron"}]')
        .inputItems('1x productivebees:spawn_egg_blue_banded_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:lead"}]');

    // 镍蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:iron"}]')
        .inputItems('1x productivebees:spawn_egg_sweat_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:nickel"}]');

    // 因瓦合金蜂（Invar）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:iron"}]')
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:nickel"}]')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:invar"}]');

    // 蓝锥晶蜂（Benitoite Crystal）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:blazing"}]')
        .inputItems('1x bigreactors:benitoite_crystal')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:benitoite_crystal"}]');

    // 蓝晶蜂（Cyanite）
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:radioactive"}]')
        .inputItems('1x bigreactors:cyanite_block')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:cyanite"}]');

    // 采石蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:chocolate"}]')
        .inputItems('1x productivebees:spawn_egg_digger_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_quarry_bee');

    // 农民蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_lumber_bee')
        .inputItems('1x productivebees:spawn_egg_rancher_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_farmer_bee');

    // 丘比特蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_farmer_bee')
        .inputItems('1x productivebees:spawn_egg_rancher_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_cupid_bee');

    // 蜜袋蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:sugarbag_nest')
        .inputItems('1x productivebees:honey_treat')
        .inputItems('1x productivebees:bee_cage')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:sugarbag"}]');

    // 次杨水酸蜜蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:sugarbag"}]')
        .inputItems('1x productivebees:spawn_egg_neon_cuckoo_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:pepto_bismol"}]');

    // 收集蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x minecraft:bee_spawn_egg')
        .inputItems('1x minecraft:hopper')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_collector_bee');

    // 囤积蜂刷怪蛋
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_collector_bee')
        .inputItems('1x minecraft:shulker_shell')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_hoarder_bee');

    // 硅蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_nomad_bee')
        .inputItems('1x productivebees:spawn_egg_reed_bee')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:silicon"}]');

    // 废辐蜜蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:radioactive"}]')
        .inputItems('1x ae2omnicells:spent_nuclear_waste_singularity')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:wasted_radioactive"}]');

    // 玫磁蜜蜂
    event.recipes.mbd2.bee_craft()
        .duration(20)
        .inputItems('1x productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:blutonium"}]')
        .inputItems('1x bigreactors:magentite_block')
        .inputItems('1x productivebees:honey_treat')
        .outputItems('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:magentite"}]');
});
