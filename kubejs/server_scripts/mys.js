ServerEvents.recipes(event => {
    event.shaped(Item.of('mysticalagriculture:soulstone', 1), [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'minecraft:stone',
        B: 'minecraft:soul_sand'
    });

});
