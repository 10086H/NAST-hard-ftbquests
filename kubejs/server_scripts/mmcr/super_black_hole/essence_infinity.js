ServerEvents.recipes(event => {
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'treeoflight:super_black_hole_process',
        tick_time: 20,
        parallelized: true,
        requirements: [
            
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'extendedae:infinity_water_cell' },
                count: 1
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'extendedae:infinity_cobblestone_cell' },
                count: 1
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'jdte:time_fluid_source' },
                count: 1
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'data_energistics:data_cell_infinity' },
                count: 1
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'kubejs:firmament_dust_infinity_cell' },
                count: 1
            },

          
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'ae2lt:mysterious_cell' },
                count: 1,
                components: {
                    'minecraft:custom_data': {
                        type: 'exact',
                        value: { CellType: 2 }
                    }
                }
            },

            // 无限引力子元件既是减压投资，也是无限精华的组成元件。
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'ae2_gvt:infinite_graviton_storage_cell' },
                count: 1
            },
            // ===== cell4:infinity_tag_cell：用 cell4name / cell4tag / cell4blacklist 区分 =====
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'cell4:infinity_tag_cell' },
                count: 1,
                components: {
                    'minecraft:custom_data': {
                        type: 'exact',
                        value: {
                            cell4name: '无限矿石元件',
                            cell4tag: ['c:ores']
                        }
                    }
                }
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'cell4:infinity_tag_cell' },
                count: 1,
                components: {
                    'minecraft:custom_data': {
                        type: 'exact',
                        value: {
                            cell4blacklist: ['minecraft:infested_deepslate', 'minecraft:infested_stone'],
                            cell4name: '无限自然方块元件',
                            cell4tag: ['productivebees:flowers/quarry']
                        }
                    }
                }
            },

            // ===== cell4:infinity_item_cell：用 cell4name / cell4item 区分 =====
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'cell4:infinity_item_cell' },
                count: 1,
                components: {
                    'minecraft:custom_data': {
                        type: 'exact',
                        value: {
                            cell4item: ['data_energistics:data_crystal_block'],
                            cell4name: '无限数据水晶块元件'
                        }
                    }
                }
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'cell4:infinity_item_cell' },
                count: 1,
                components: {
                    'minecraft:custom_data': {
                        type: 'exact',
                        value: {
                            cell4item: ['mekanism:energy_tablet'],
                            cell4name: '无限能量板元件'
                        }
                    }
                }
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'cell4:infinity_item_cell' },
                count: 1,
                components: {
                    'minecraft:custom_data': {
                        type: 'exact',
                        value: {
                            cell4item: ['mekanism:dust_lithium'],
                            cell4name: '无限锂元件'
                        }
                    }
                }
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'cell4:infinity_item_cell' },
                count: 1,
                components: {
                    'minecraft:custom_data': {
                        type: 'exact',
                        value: {
                            cell4item: ['ae2lt:overload_crystal_block'],
                            cell4name: '过载水晶块无限元件'
                        }
                    }
                }
            },

            // ===== 输出 & 能量 =====
            {
                type: 'minecraft:item',
                io: 'output',
                stack: {
                    id: 'treeoflight:essence_infinity',
                    count: 1
                }
            },
            {
                type: 'neoforge:energy',
                io: 'input',
                fe_per_tick: 1000000000000
            }
        ]
    }).id('kubejs:essence_infinitys')
})
