ServerEvents.recipes(event => {
event.shaped('mbd2:sun_guiy', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'mekanismsun:artificial_sun_port',
        B: 'mekanismsun:supernova_control_circuit',
        C: 'mmcr:distillation_plant_controller',
    });

event.shaped('mbd2:sun_in', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'mekanismsun:artificial_sun_port',
        B: 'cookingforblockheads:sink',
        C: 'mekanismsun:supernova_control_circuit',
    });

  event.recipes.mbd2.sun_guiy()
    .duration(1)
    .inputChemicals('mekanism_extras:rich_naquadah_fuel')
    .inputChemicals('mekanism_extras:rich_uranium_fuel')
    .outputChemicals('1000000000x mekanism_extras:polonium-208')

})
