ServerEvents.recipes(event => {
    event.remove({ output: 'compactmekanismmachines:compact_thermal_evaporation' });
    event.remove({ output: 'compactmekanismmachines:compact_fission_reactor' });
    event.remove({ output: 'compactmekanismmachines:compact_industrial_turbine' });
    event.remove({ output: 'compactmekanismmachinesplus:compact_thermoelectric_boiler' });
    event.remove({ output: 'compactmekanismmachinesplus:compact_fusion_reactor' });
    event.remove({ output: 'compactmekanismmachinesplus:compact_sps' });
event.custom({
        // 配方类型：必须是小写，多个单词用下划线(_)连接
        type: 'ae2lt:overload_processing', // 物品输入列表
        inputs: [
            { ingredient: { item: 'mekanism:thermal_evaporation_controller' }, count: 1 },
            { ingredient: { item: 'mekanism:thermal_evaporation_valve' }, count: 6 },
            { ingredient: { item: 'mekanism:thermal_evaporation_block' }, count: 500 }
        ],
 results: [{ id: 'compactmekanismmachines:compact_thermal_evaporation', count: 1 } ], // 配方产出
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    })
event.custom({
        // 配方类型：必须是小写，多个单词用下划线(_)连接
        type: 'ae2lt:overload_processing', // 物品输入列表
        inputs: [
            { ingredient: { item: 'mekanismgenerators:fission_reactor_casing' }, count: 2048},
            { ingredient: { item: 'mekanismgenerators:fission_fuel_assembly' }, count: 1920 },
            { ingredient: { item: 'mekanismgenerators:control_rod_assembly' }, count: 128 },
            { ingredient: { item: 'mekanismgenerators:fission_reactor_port' }, count: 6 }
        ],
 results: [{ id: 'compactmekanismmachines:compact_fission_reactor', count: 1 } ], // 配方产出
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    })
event.custom({
        // 配方类型：必须是小写，多个单词用下划线(_)连接
        type: 'ae2lt:overload_processing', // 物品输入列表
        inputs: [
            { ingredient: { item: 'mekanismgenerators:fusion_reactor_controller' }, count: 1},
            { ingredient: { item: 'mekanismgenerators:fusion_reactor_frame' }, count: 64 },
            { ingredient: { item: 'mekanismgenerators:laser_focus_matrix' }, count: 1},
            { ingredient: { item: 'mekanismgenerators:fusion_reactor_port' }, count: 5 }
        ],
 results: [{ id: 'compactmekanismmachinesplus:compact_fusion_reactor', count: 1 } ], // 配方产出
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    })
event.custom({
        // 配方类型：必须是小写，多个单词用下划线(_)连接
        type: 'ae2lt:overload_processing', // 物品输入列表
        inputs: [
            { ingredient: { item: 'mekanism:sps_casing' }, count: 200},
            { ingredient: { item: 'mekanism:sps_port' }, count: 3 },
            { ingredient: { item: 'mekanism:supercharged_coil' }, count: 1}
        ],
 results: [{ id: 'compactmekanismmachinesplus:compact_sps', count: 1 } ], // 配方产出
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    })
event.custom({
        // 配方类型：必须是小写，多个单词用下划线(_)连接
        type: 'ae2lt:overload_processing', // 物品输入列表
        inputs: [
            { ingredient: { item: 'mekanism:boiler_casing' }, count: 2048},
            { ingredient: { item: 'mekanism:superheating_element' }, count: 256 },
            { ingredient: { item: 'mekanism:pressure_disperser' }, count: 256},
            { ingredient: { item: 'mekanism:boiler_valve' }, count: 6}
        ],
 results: [{ id: 'compactmekanismmachinesplus:compact_thermoelectric_boiler', count: 1 } ], // 配方产出
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    })

event.custom({
        // 配方类型：必须是小写，多个单词用下划线(_)连接
        type: 'ae2lt:overload_processing', // 物品输入列表
        inputs: [
            { ingredient: { item: 'mekanismgenerators:turbine_rotor' }, count: 4096},
            { ingredient: { item: 'mekanismgenerators:turbine_blade' }, count: 8192 },
            { ingredient: { item: 'compactmekanismmachines:compressed_wind_generator_x532480' }, count: 1},
            { ingredient: { item: 'mekanismgenerators:rotational_complex' }, count: 64},
            { ingredient: { item: 'bigreactors:reinforced_turbinecontroller' }, count: 64},
            { ingredient: { item: 'mekanismgenerators:turbine_vent' }, count: 8192 },
            { ingredient: { item: 'mekanismgenerators:turbine_casing' }, count: 8192},
            { ingredient: { item: 'mekanism:pressure_disperser' }, count: 4096 },
            { ingredient: { item: 'bigreactors:reinforced_reactorcasing' }, count: 8192},

        ],
 results: [{ id: 'compactmekanismmachines:compact_industrial_turbine', count: 1 } ], // 配方产出
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 32767,
        lightningTier: "extreme_high_voltage"
    })








})
