

MMCREvents.startup(event => {
    // 等级类型
    const api = event.getAPI()
    event.createLevelType("kubejs:coil_tier")
        .displayNameKey("level.kubejs.coil_tier")
        .register()

    event.createLevel("kubejs:cupronickel_coil")
        .type("kubejs:coil_tier").priority(10)
        .state('gt_deco_materials:cupronickel_coil_block').register()

    
})
