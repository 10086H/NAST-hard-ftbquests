ServerEvents.recipes(event => {
    // 配方1
    event.remove({output:'bigger_ae2:quantum_cell_component'})
    event.remove({output:'bigger_ae2:digital_singularity_cell_component'})
    event.shaped('bigger_ae2:quantum_cell_component', [
        'BDB',
        'CAC',
        'BCB'
    ], {
        A: 'megacells:cell_component_4m',
        B: 'ae2:sky_dust',
        C: 'megacells:bulk_cell_component',
        D: 'advanced_ae:quantum_processor'
    });
    event.shaped('bigger_ae2:digital_singularity_cell_component', [
        'BDB',
        'CAE',
        'BDB'
    ], {
        A: 'extendedae_plus:infinity_core',
        B: 'bigreactors:insanite_block',
        C: 'appgen:generating_component_256m',
        D: 'ae2lt:overload_processor',
        E: 'bigger_ae2:quantum_cell_component'
    });


});
