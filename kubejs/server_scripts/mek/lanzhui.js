let $ItemStack = Java.loadClass("net.minecraft.world.item.ItemStack");

ServerEvents.recipes(event=>{

    event.recipes.mekanism.crushing(new $ItemStack('bigreactors:benitoite_crystal',6),'bigreactors:benitoite_ore')
     event.recipes.mekanism.crushing(new $ItemStack('bigreactors:anglesite_crystal',6),'bigreactors:anglesite_ore')
})
