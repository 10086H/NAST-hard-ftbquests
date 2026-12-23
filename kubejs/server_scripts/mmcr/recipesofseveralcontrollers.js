ServerEvents.recipes(event=>{

event.shaped('mmcr:advanced_materials_assembler_controller',
        ['BCB',
        'CAC',
        'BCB'],
    {"A":'mekanismsun:assembler',
        "B":'ae2lt:advanced_wireless_overloaded_controller',
        "C":'mmcr:basic_casing'
    });

event.shaped('mmcr:super_black_hole_controller',
        ['ABA',
        'ACB',
        'ABA'],
    {
        "A":'gt_deco_materials:high_power_casing',
        "B":'gt_deco_materials:spacetime_compression_field_generator',
        "C":'gt_deco_materials:uxv'
    });


event.shaped('mmcr:forged_star_machine_controller',
        ['CAC',
        'ABA',
        'CDC'],
    {"A":'compactmekanismmachinesplus:compact_fusion_reactor',
        "B":'ae2lt:advanced_wireless_overloaded_controller'
        ,"C":'mekanismsun:artificial_sun_casing',
        "D":'mekanismsun:artificial_sun_port'
    });

event.shaped('mmcr:dimension_orb_machine_controller',
        ['CBC',
        'BAB',
        'CBC'],
    {"A":'mekanism:dimensional_stabilizer',
    "B":'enderio_evolution:stellar_alloy_block',
    "C":'minecraft:polished_diorite'

    });

})