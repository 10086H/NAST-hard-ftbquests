let $Ingredient = Java.loadClass("net.minecraft.world.item.crafting.Ingredient");

ServerEvents.recipes(event=>{
event.recipes.industrialforegoing.dissolution_chamber(

'ifeu:creative_capacitor',
        [
        Ingredient.of('ifeu:dragon_star',64),
        Ingredient.of('ifeu:ultimate_machine_frame',16),
        Ingredient.of('treeoflight:rich_energy_core',1),
        Ingredient.of('industrialforegoing:plastic',64),
        Ingredient.of('industrialforegoing:pink_slime_ingot',64),
         Ingredient.of('industrialforegoing:plastic',64),
         Ingredient.of('industrialforegoing:plastic',64),
         Ingredient.of('industrialforegoing:plastic',64)
        ],
    'ifeu:liquid_dragon_breath',100   
)

})  
