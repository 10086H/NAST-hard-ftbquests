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
                item: { item: 'ae2:creative_energy_cell' },
                count: 1
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'ifeu:creative_capacitor' },
                count: 1
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'powah:energy_cell_creative' },
                count: 1
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'enderio:creative_power' },
                count: 1
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'draconicevolution:creative_op_capacitor' },
                count: 1
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'mekanism:creative_energy_cube' },
                count: 1,
                components: {
                    // 能量：NBT 里是 [L;9223372036854775807L]（创造方块满电），
                    // JS 数字存不下 Long.MAX_VALUE 的精度，所以用 range 谓词比较（9.223372036854776e18 就是 2^63）
                    'mekanism:energy': {
                        type: 'map',
                        values: {
                            energy_containers: {
                                type: 'list',
                                values: [
                                    { type: 'range', min: 9.223372036854776e18, max: 9.223372036854776e18 }
                                ]
                            }
                        }
                    },
                    // 侧面配置：这是区分“哪一个创造 cube”的关键（能量组件所有创造 cube 都是满的，区分不了）
                    // 与物品 NBT 里的 mekanism:side_config 一一对应，eject 从 1b 换成 true
                   
                }
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: { item: 'integrateddynamics:energy_battery_creative' },
                count: 1
            },
            {
                type: 'neoforge:energy',
                io: 'input',
                fe_per_tick: 1000000000000
            },
            {
                type: 'minecraft:item',
                io: 'output',
                stack: {
                    id: 'treeoflight:essence_energy',
                    count: 1
                }
            }
        ]
    }).id('kubejs:essence_energy')
})
