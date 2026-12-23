ServerEvents.recipes(event => {
    // 1. 删除 纯净辐照水晶 -> 核废料 的配方
    event.remove({ 
        type: 'mekanism:oxidizing', 
        input: 'ae2cs:purified_irradiated_crystal' 
    })
})

ServerEvents.recipes(event => {

    event.custom({
        type: 'mekanism:oxidizing',
        input: { 
            item: 'ae2cs:purified_irradiated_crystal'
        },
        output: { 
            id: 'mekanism:fissile_fuel', 
            amount: 500 
        }
    })
})
