ServerEvents.recipes(event => {
    event.shaped('mbd2:hxhx', [
    'ABA',
    'BCB',
    'ABA'
], {
    A: 'mekanismsun:artificial_sun_port',
    B: 'mekanism_extras:infinite_fluid_tank',
    C: 'mekmm:large_rotary_condensentrator',
    })
    event.shaped('mbd2:hxzz', [
    'ABA',
    'CDC',
    'ABA'
], {
    A: 'justdynathings:ticker',
    B: 'mekmm:large_solar_neutron_activator',
    C: 'mbd2:hxhx',
    D: 'ae2lt:mysterious_cell[custom_data={CellType:1b}]',
    })

 event.recipes.mbd2.hxhx()
    .duration(1)
    .inputFE(100000)
    .inputChemicals('1000000x mekanism_extras:polonium_containing_steam')
    .outputFluids('1000000x mekanism_extras:polonium_containing_solution')
 event.recipes.mbd2.hxhx()
    .duration(1)
    .inputFE(100000)
    .inputFluids('1000000x mekanism_extras:polonium-208')
    .outputChemicals('1000000x mekanism_extras:polonium-208')
//
 event.recipes.mbd2.hxhx()
    .duration(1)
    .inputFE(100000)
    .inputFluids('1000000x mekanism_extras:polonium_containing_solution')
    .outputChemicals('1000000x mekanism_extras:polonium_containing_steam')
 event.recipes.mbd2.hxhx()
    .duration(1)
    .inputFE(100000)
    .inputChemicals('1000000x mekanism_extras:polonium-208')
    .outputFluids('1000000x mekanism_extras:polonium-208')
//
 event.recipes.mbd2.hxzz()
    .duration(1)
    .inputFE(100000)
    .inputChemicals('10000000x mekanism_extras:polonium_containing_steam')
    .outputChemicals('100x mekanism:antimatter')


 event.recipes.mbd2.hxzz()
    .duration(1)
    .inputFE(100000)
    .inputChemicals('1000000x mekanism_extras:polonium-208')
    .outputChemicals('100x mekanism:antimatter')










});
