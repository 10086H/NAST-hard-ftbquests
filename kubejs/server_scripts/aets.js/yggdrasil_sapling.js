
ServerEvents.recipes(event=>{

   
    event.shapeless('ae2ts:yggdrasil_sapling',['treeoflight:technology_itself','#minecraft:saplings'])

    
})
ServerEvents.afterRecipes(event=>{

event.remove({output:'ae2ts:yggdrasil_sapling',input:['ae2ts:yggdrasil_sapling']})

})