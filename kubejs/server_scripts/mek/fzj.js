ServerEvents.recipes(event => {
    event.remove({ output: 'mekmm:replicator' });
    event.shaped('mekmm:replicator', [
        'ABA',
        'CFD',
        'AEA'
    ], {
        A: 'mekanismsun:artificial_sun_port',
        B: 'mekanismsun:alloyer',
        C: 'mekanismsun:transmutator',
        D: 'mekanismsun:assembler',
        E: 'mekanismsun:electric_neutron_activator',
        F: 'ae2lt:mysterious_cell[custom_data={CellType:2b}]'
    });





});
