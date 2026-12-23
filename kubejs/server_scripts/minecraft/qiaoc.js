ServerEvents.recipes(event => {
       event.recipes.draconicevolution.fusion_crafting(
    
    'minecraft:leather',// 输入物品
    [
        'minecraft:feather','minecraft:feather','minecraft:feather','minecraft:feather',
        'mysticalagradditions:dragon_scale','mysticalagradditions:dragon_scale','mysticalagradditions:dragon_scale','mysticalagradditions:dragon_scale',
        'minecraft:feather','minecraft:feather','minecraft:feather','minecraft:feather',
    ], 
    'minecraft:elytra', // 结果物品堆
    "draconic", // 等级可以是 (draconium, wyvern, draconic, chaotic)
    2000000000, // 能量
  );
});
