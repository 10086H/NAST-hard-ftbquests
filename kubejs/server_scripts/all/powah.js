ServerEvents.recipes(event => {
    // 移除原版配方
    event.recipes.powah.energizing([
        'minecraft:diamond_block',
        'alltheores:netherite_plate',
        'minecraft:netherrack',
    ], 'minecraft:netherite_upgrade_smithing_template', 1000000);
    // 
    event.recipes.powah.energizing([
        "allthemodium:allthemodium_plate",
        "minecraft:netherite_upgrade_smithing_template",
        "minecraft:netherite_block",
        "minecraft:deepslate"
    ], "allthemodium:allthemodium_upgrade_smithing_template", 1000000);

        event.recipes.powah.energizing([
        "allthemodium:vibranium_plate",
        "allthemodium:allthemodium_upgrade_smithing_template",
        "allthemodium:allthemodium_block",
        "allthemodium:ancient_stone"
    ], "allthemodium:vibranium_upgrade_smithing_template", 1000000);

            event.recipes.powah.energizing([
        "allthemodium:unobtainium_plate",
        "allthemodium:vibranium_upgrade_smithing_template",
        "allthemodium:vibranium_block",
        "minecraft:end_stone"
    ], "allthemodium:unobtainium_upgrade_smithing_template", 1000000);

            event.recipes.powah.energizing([
        'allthemodium:allthemodium_block',
        'allthemodium:vibranium_block',
        'allthemodium:piglich_heart',
        'allthemodium:piglich_heart',
        'allthemodium:piglich_heart',
        'allthemodium:piglich_heart'
    ], 'allthemodium:vibranium_allthemodium_alloy_block', 1000000);

            event.recipes.powah.energizing([
        'allthemodium:allthemodium_block',
        'allthemodium:unobtainium_block',
        'allthemodium:piglich_heart',
        'allthemodium:piglich_heart',
        'allthemodium:piglich_heart',
        'allthemodium:piglich_heart'
    ], 'allthemodium:unobtainium_allthemodium_alloy_block', 1000000);

            event.recipes.powah.energizing([
        'allthemodium:vibranium_block',
        'allthemodium:unobtainium_block',
        'allthemodium:piglich_heart',
        'allthemodium:piglich_heart',
        'allthemodium:piglich_heart',
        'allthemodium:piglich_heart'
    ], 'allthemodium:unobtainium_vibranium_alloy_block', 1000000);






});
