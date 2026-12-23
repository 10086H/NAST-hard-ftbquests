ServerEvents.recipes(event => {
event.remove({ output: 'mekanismsun:artificial_sun_port' });
event.recipes.draconicevolution.fusion_crafting(
    "draconicevolution:chaotic_core",// 输入物品
    [
        "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", 
        "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", 
        "bigreactors:insanite_block","bigreactors:insanite_block","bigreactors:insanite_block","bigreactors:insanite_block",
        "bigreactors:insanite_block","bigreactors:insanite_block","bigreactors:insanite_block","bigreactors:insanite_block",
        "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", 
        "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", "enderio_evolution:stellar_alloy_block", 
    ], 
    "4x mekanismsun:artificial_sun_casing", // 结果物品堆
    "chaotic", // 等级可以是 (draconium, wyvern, draconic, chaotic)
    2000000000, // 能量
);
event.recipes.draconicevolution.fusion_crafting(
    'bigger_ae2:digital_singularity_flux_storage_cell',// 输入物品
[
    'mekanismsun:artificial_sun_casing','mekanismsun:artificial_sun_casing','mekanismsun:artificial_sun_casing','mekanismsun:artificial_sun_casing',
    'bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell',
    'appgen:singularity_generator_256m','mekanism_extras:infinite_induction_provider','appgen:flux_generator_256m','mekanism_extras:infinite_induction_provider',
    'appgen:singularity_generator_256m','mekanism_extras:infinite_induction_provider','appgen:flux_generator_256m','mekanism_extras:infinite_induction_provider',
    'bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell','bigreactors:energizercell',
    'mekanismsun:artificial_sun_casing','mekanismsun:artificial_sun_casing','mekanismsun:artificial_sun_casing','mekanismsun:artificial_sun_casing'
], 
   'mekanismsun:artificial_sun_port', // 结果物品堆
    "chaotic", // 等级可以是 (draconium, wyvern, draconic, chaotic)
    2000000000, // 能量
);














});
