const   $SizedIngredient  = Java.loadClass('net.neoforged.neoforge.common.crafting.SizedIngredient') 

Java.loadClass("net.neoforged.neoforge.common.crafting.SizedIngredient")
ServerEvents.recipes(event=>{

event.recipes.powah.energizing([
    $SizedIngredient.of('allthecompressed:energized_steel_block_6x',5),
    $SizedIngredient.of('allthecompressed:blazing_crystal_block_6x',4),
    $SizedIngredient.of('allthecompressed:niotic_crystal_block_6x',3),
    $SizedIngredient.of('allthecompressed:spirited_crystal_block_6x',2),
    $SizedIngredient.of('allthecompressed:nitro_crystal_block_6x',1),
    'ae2omnicells:creative_ae_cell_long'
],'treeoflight:universe_in_sleeve',
    2100000000
)

})
