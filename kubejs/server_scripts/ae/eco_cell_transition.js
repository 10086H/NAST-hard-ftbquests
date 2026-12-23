// NAST-028
ServerEvents.recipes(event => {
    function upgrade(previous, next, powder, energy) {
        event.custom({
            type: 'neoecoae:integrated_working_station',
            inputItems: [
                { item: 'ae2:cell_component_' + previous, count: 2 },
                { item: powder, count: 4 },
                { item: 'ae2:calculation_processor', count: 1 },
                { item: 'ae2:quartz_glass', count: 1 }
            ],
            itemOutput: { id: 'ae2:cell_component_' + next, count: 1 },
            processingTicks: 200,
            energy: energy
        }).id('nast:eco_transition/cell_component_' + next)
    }

    upgrade('1k', '4k', 'minecraft:redstone', 18000)
    upgrade('4k', '16k', 'minecraft:glowstone_dust', 36000)
    upgrade('16k', '64k', 'minecraft:glowstone_dust', 72000)
    upgrade('64k', '256k', 'ae2:sky_dust', 144000)
})
