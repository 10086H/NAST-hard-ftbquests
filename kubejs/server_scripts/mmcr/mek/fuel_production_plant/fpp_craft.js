ServerEvents.recipes(event => {
    event.shaped(Item.of('mmcr:fuel_production_plant_controller', 1), [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: 'mekanism:block_osmium',
        B: 'mekanism:ultimate_control_circuit',
        C: 'mekanism:alloy_atomic',
        D: 'mekanism:steel_casing'
    });





});
