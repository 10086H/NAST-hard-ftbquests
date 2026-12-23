ServerEvents.recipes(event => {
    // 配方1
    event.shaped('mbd2:mbd_gadgets', [
        ' A ',
        'ABA',
        ' A '
    ], {
        A: 'mekanism:ingot_refined_obsidian',
        B: 'ae2:engineering_processor'
    });

});
