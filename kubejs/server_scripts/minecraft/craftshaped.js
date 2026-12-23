ServerEvents.recipes(event => {


    event.shaped('mekanism:creative_energy_cube[mekanism:energy={energy_containers:[L;9223372036854775807L]}]',
        [   ' A ',
            ' B ',
            '   '], {
        "A": 'mekanism:creative_energy_cube',
        "B": 'treeoflight:rich_energy_core'
    }
    )
    event.shaped('mekanism:creative_energy_cube',[
        'BCD',
        'EAF',
        'GHI'
    ],{
"A":'trashcans:energy_trash_can',
"B":'mekanism_extras:alloy_shining',
"C":'mekanism:alloy_infused',
"D":'mekanism:alloy_atomic',
"E":'mekanism:alloy_reinforced',
"F":'mekanismsun:supernova_alloy',
"G":'mekanism_extras:alloy_radiance',
"H":'mekanism_extras:alloy_thermonuclear',
"I":'mekanism_extras:alloy_spectrum'
    }
)

event.shapeless('enderio:creative_power'
    ,[
'treeoflight:rich_energy_core',
'enderio_evolution:stellar_capacitor_bank',
'enderio:frank_n_zombie',
'enderio:sentient_ender',
'enderio_evolution:stellar_capacitor_bank'


])

})
