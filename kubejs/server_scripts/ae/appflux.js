ServerEvents.recipes(event => {
    // 配方1
    event.remove({output:'appflux:core_1k'})
    event.shaped('appflux:core_1k', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'ae2:certus_quartz_dust',
        B: 'appflux:redstone_crystal',
        C: 'mekanism:basic_energy_cube',
    });

});
