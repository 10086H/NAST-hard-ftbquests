/*
ServerEvents.afterRecipes(event => {
    // 注意：event.remove 在 ServerEvents.recipes 阶段只能看到数据包自带配方，
    // 看不到同一次 reload 里脚本（event.shaped 等）添加的配方；
    // 因此这里改到 afterRecipes 阶段再删（此时所有配方都已进入配方管理器）。
    event.remove({
        output: 'productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:myriadcreations"}]'
    })
    
}
)

*/
ServerEvents.recipes(event=>{
    event.shapeless('productivebees:spawn_egg_configurable_bee[entity_data={id:"productivebees:configurable_bee",type:"productivebees:myriadcreations"}]',[
'treeoflight:technology_itself',
'minecraft:bee_spawn_egg'

    ])
})