ServerEvents.recipes(event => {
    const core = 'nast_mmcr_core:'
    const fraction = (id, amount) => ({
        type: 'minecraft:fluid', io: 'output', stack: { id: id, amount: amount }
    })

    // 分馏层不足时允许丢弃多余馏分，不根据输出数设置最低层数。
    const distill = (name, temperature, products) => {
        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: core + 'distillation_tower',
            tick_time: 200,
            allow_partial_outputs: true,
            requirements: [
                { type: 'minecraft:fluid', io: 'input', fluid: { tag: 'c:' + name }, amount: 1000 },
                { type: 'mekanism:temperature', io: 'input', value: temperature }
            ].concat(products)
        }).id(core + 'distillation_tower/' + name)
    }

    distill('crude_oil', 650, [
        fraction(core + 'naphtha', 300),
        fraction(core + 'kerosene', 300),
        fraction(core + 'wax_oil', 200),
        fraction(core + 'residual_oil', 200)
    ])

    // MEK 的 rotary/ethene 已在液态乙烯与化学品乙烯之间双向转换。
    distill('hydrogenated_kerosene', 800, [
        fraction(core + 'aviation_kerosene', 400),
        fraction(core + 'naphtha', 200),
        fraction(core + 'lpg', 100),
        fraction('mekanism:ethene', 200),
        fraction(core + 'propylene', 100)
    ])
})
