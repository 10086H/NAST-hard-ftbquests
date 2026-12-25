const { $Chemical } = require("@package/mekanism/api/chemical");
const { $ChemicalStack } = require("@package/mekanism/api/chemical");
const { $HolderLookup } = require("@package/net/minecraft/core");
const { $Holder } = require("@package/net/minecraft/core");

ServerEvents.recipes(event=>{

event.recipes.mekanism.oxidizing(MekanismChemical.stack('mekanismsun:electrum',10) ,'alltheores:electrum_dust')
event.recipes.mekmm.recycler('pigmeecraft:pigmee_fumo','treeoflight:technology_itself',1)

event.recipes.mekanism.combining('mekanismsun:supernova_control_circuit','mekanism_extras:infinite_control_circuit',new $ItemStack('mekanismsun:supernova_alloy',5))

})