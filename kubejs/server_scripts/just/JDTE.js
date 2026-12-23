ServerEvents.recipes(event => {
event.remove({ output: 'jdte:greenhouse' })
event.remove({ output: 'jdte:large_greenhouse' })
    event.shaped('jdte:greenhouse', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'mekanism_extras:absolute_planting_factory',
        B: 'justdirethings:celestigem',
        C: 'justdirethings:eclipsealloy_ingot',
        D: 'jdte:crystal_incubator',
        E: 'justdirethings:time_crystal',
    });

    event.shaped('jdte:large_greenhouse', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'mekanism_extras:cosmic_planting_factory',
        B: 'justdirethings:celestigem',
        C: 'justdirethings:eclipsealloy_ingot',
        D: 'jdte:greenhouse',
        E: 'justdirethings:time_crystal',
    });






});
