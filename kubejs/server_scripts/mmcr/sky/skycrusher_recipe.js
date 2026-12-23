MMCREvents.server(event => {


new MachineRecipeBuilderJS("kubejs:sky_dust")
.notConsumableItemInput('justdirethings:celestigem_block',64)
.recipePool("kubejs:sky_crushing")
.itemOutput('ae2lt:floating_matter',2000)
.itemOutput('ae2lt:firmament_dust',2000)
.tickTime(20)
.energyPerTick(1000000)
.parallelized(true)
.build()



})