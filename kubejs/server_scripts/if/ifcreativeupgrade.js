const $BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $SizedFluidIngredient = Java.loadClass('net.neoforged.neoforge.fluids.crafting.SizedFluidIngredient')



ServerEvents.recipes(event => {
    event.recipes.industrialforegoing.dissolution_chamber(
        'ifeu:creative_chance_addon',
        ['treeoflight:super_machine_core',
            'ifeu:chance_addon_6',
            'ifeu:dragon_star',
            'ifeu:dragon_star',
            'ifeu:dragon_star',
            'ifeu:dragon_star'

        ],
        $SizedFluidIngredient.of($BuiltInRegistries.FLUID.get('industrialforegoing:ether_gas'), 64000),
        100


    )

    event.recipes.industrialforegoing.dissolution_chamber(
        'ifeu:creative_addon',
        ['treeoflight:super_machine_core',
            'ifeu:dragon_star',
            'ifeu:dragon_star',
            'ifeu:dragon_star',
            'ifeu:speed_addon_6',
            'ifeu:efficiency_addon_6',
            'ifeu:processing_addon_6',
            'ifeu:energy_addon_6'
        ],
        $SizedFluidIngredient.of($BuiltInRegistries.FLUID.get('ifeu:liquid_sculk_matter'), 64000)
        ,
        100

    )

})
