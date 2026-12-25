ServerEvents.recipes(event=>{
event.remove({id:'ae2mm:smithing_templates/netherite_upgrade_from_essence'})

event.remove({id:'alltheores:processing/fluorite/dust/from_ore'})
})
ServerEvents.afterRecipes(event=>{

    event.remove({output:'mysticalagriculture:ae2mm_firmament_dust_seeds'})

event.remove({output:'mysticalagriculture:ae2mm_floating_matter_seeds'})


})