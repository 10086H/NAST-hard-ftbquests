// 在 JEI/REI/EMI 中隐藏 Modern Industrialization 所有单方块机器（38 台）
// KubeJS 7：recipe_viewer 事件在 server_scripts 中注册，会自动同步到客户端。
RecipeViewerEvents.removeEntries('item', event => {
    const ids = [
        'modern_industrialization:bronze_boiler',
        'modern_industrialization:bronze_compressor',
        'modern_industrialization:bronze_cutting_machine',
        'modern_industrialization:bronze_furnace',
        'modern_industrialization:bronze_macerator',
        'modern_industrialization:bronze_mixer',
        'modern_industrialization:bronze_water_pump',
        'modern_industrialization:steel_boiler',
        'modern_industrialization:steel_compressor',
        'modern_industrialization:steel_cutting_machine',
        'modern_industrialization:steel_furnace',
        'modern_industrialization:steel_macerator',
        'modern_industrialization:steel_mixer',
        'modern_industrialization:steel_packer',
        'modern_industrialization:steel_unpacker',
        'modern_industrialization:steel_water_pump',
        'modern_industrialization:steel_wiremill',
        'modern_industrialization:electric_compressor',
        'modern_industrialization:electric_cutting_machine',
        'modern_industrialization:electric_furnace',
        'modern_industrialization:electric_macerator',
        'modern_industrialization:electric_mixer',
        'modern_industrialization:electric_packer',
        'modern_industrialization:electric_unpacker',
        'modern_industrialization:electric_water_pump',
        'modern_industrialization:electric_wiremill',
        'modern_industrialization:assembler',
        'modern_industrialization:polarizer',
        'modern_industrialization:centrifuge',
        'modern_industrialization:electrolyzer',
        'modern_industrialization:chemical_reactor',
        'modern_industrialization:lv_diesel_generator',
        'modern_industrialization:mv_diesel_generator',
        'modern_industrialization:hv_diesel_generator',
        'modern_industrialization:replicator',
        'modern_industrialization:lv_steam_turbine',
        'modern_industrialization:mv_steam_turbine',
        'modern_industrialization:hv_steam_turbine',
    ]
    for (const id of ids) {
        event.remove(id)
    }
    console.log(`[MI] JEI 已隐藏单方块机器：${ids.length} 个`)
})
