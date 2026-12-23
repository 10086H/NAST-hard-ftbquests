ServerEvents.recipes(event => {
    event.remove({ output: 'mekanism:basic_energy_cube' });
    event.remove({ output: 'mekanism:advanced_energy_cube' });
    event.remove({ output: 'mekanism:elite_energy_cube' });
    event.remove({ output: 'mekanism:ultimate_energy_cube' });
    event.shaped('mekanism:basic_energy_cube', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'minecraft:redstone',
        B: 'enderio:basic_capacitor_bank',
        C: 'mekanism:ingot_osmium',
        D: 'mekanism:steel_casing'
    });
    event.shaped('mekanism:advanced_energy_cube', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism:alloy_infused',
        B: 'enderio:advanced_capacitor_bank',
        C: 'enderio:conductive_alloy_ingot',
        D: 'mekanism:basic_energy_cube'
    });
    event.shaped('mekanism:elite_energy_cube', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism:alloy_reinforced',
        B: 'enderio:vibrant_capacitor_bank',
        C: 'enderio:energetic_alloy_ingot',
        D: 'mekanism:advanced_energy_cube'
    });
    event.shaped('mekanism:ultimate_energy_cube', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism:alloy_atomic',
        B: 'appgen:flux_cell',
        C: 'enderio:vibrant_alloy_ingot',
        D: 'mekanism:elite_energy_cube'
    });
event.remove({ output: 'mekanism_extras:absolute_energy_cube' });
event.remove({ output: 'mekanism_extras:supreme_energy_cube' });
event.remove({ output: 'mekanism_extras:cosmic_energy_cube' });
event.remove({ output: 'mekanism_extras:infinite_energy_cube' });

    event.shaped('mekanism_extras:absolute_energy_cube', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism_extras:alloy_radiance',
        B: 'appgen:flux_cell',
        C: 'enderio_evolution:crystalline_alloy_ingot',
        D: 'mekanism:ultimate_energy_cube'
    });
    event.shaped('mekanism_extras:supreme_energy_cube', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A:'mekanism_extras:alloy_thermonuclear',
        B: 'appgen:flux_cell',
        C: 'enderio_evolution:crystalline_pink_slime_ingot',
        D: 'mekanism_extras:absolute_energy_cube'
    });
    event.shaped('mekanism_extras:cosmic_energy_cube', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A:'mekanism_extras:alloy_shining',
        B: 'appgen:dense_flux_cell',
        C: 'enderio_evolution:melodic_alloy_ingot',
        D: 'mekanism_extras:supreme_energy_cube'
    });
    event.shaped('mekanism_extras:infinite_energy_cube', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism_extras:alloy_spectrum',
        B: 'appgen:dense_flux_cell',
        C: 'enderio_evolution:stellar_alloy_ingot',
        D: 'mekanism_extras:cosmic_energy_cube'
    });







});
