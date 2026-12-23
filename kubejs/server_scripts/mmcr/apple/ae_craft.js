ServerEvents.recipes(event => {

    event.shaped(Item.of('mmcr:advanced_component_assembly_machine_controller', 1), [
        'ABA',
        'DDD',
        'ACA'
    ], {
        A: 'ae2lt:advanced_wireless_overloaded_controller',
        B: 'mekanism_extras:infinite_induction_cell',
        C: 'mekanism_extras:infinite_induction_provider',
        D: 'neoecoae:eco_cell_component_256m'
    });

    event.shaped(Item.of('mmcr:new_age_crystal_catalysis_factory_controller', 1), [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: 'ae2lt:advanced_wireless_overloaded_controller',
        B: 'ae2lt:crystal_catalyzer',
    });



});
