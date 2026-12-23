ServerEvents.recipes(event=>{

    
  
    event.recipes.mekanism.crushing('modern_industrialization:titanium_dust','modern_industrialization:titanium_ingot')
    event.recipes.minecraft.blasting('modern_industrialization:titanium_ingot','modern_industrialization:titanium_dust',10,200)

})
ServerEvents.afterRecipes(event=>{

    event.remove({
        output: 'modern_industrialization:titanium_dust',
        not: { type:'mekanism:crushing' }
    })

})