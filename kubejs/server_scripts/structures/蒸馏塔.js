MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure('nast_mmcr_core:distillation_tower')
    const hull = api.block('nast_mmcr_core:ferromanganese_hull')
    const base = api.anyOf(hull, api.anyOfFluidInput(), api.anyOfHeatInput())
    // 只允许 MMCR 单槽流体输出仓，排除扩展仓和组合接口。
    const output = api.anyOf(
        api.block('mmcr:fluid_output_hatch_tiny'),
        api.block('mmcr:fluid_output_hatch_small'),
        api.block('mmcr:fluid_output_hatch'),
        api.block('mmcr:fluid_output_hatch_reinforced'),
        api.block('mmcr:fluid_output_hatch_big'),
        api.block('mmcr:fluid_output_hatch_huge'),
        api.block('mmcr:fluid_output_hatch_ludicrous'),
        api.block('mmcr:fluid_output_hatch_vacuum')
    )

    // 每级增加一个分馏层和一个输出仓。第八级含底座和顶盖共十层。
    function tower(layers) {
        function slice(bottom, middle) {
            const rows = [bottom]
            for (let i = 0; i < layers; i++) rows.push(middle)
            rows.push('XXX')
            return rows
        }
        return stage => stage
            .pattern(slice('KKK', 'XFX'))
            .pattern(slice('KXK', 'ABA'))
            .pattern(slice('KCK', 'XAX'))
            .set('K', base)
            .set('X', hull)
            .set('A', api.block('nast_mmcr_core:ferromanganese_machine_casing'))
            .set('B', api.block('nast_mmcr_core:ferromanganese_pipe_casing'))
            .set('F', output)
            .controller('C')
    }

    structure.mainStructure(tower(1))
    for (let layers = 2; layers <= 8; layers++) {
        structure.expandStructure(tower(layers))
    }
    structure.build()
})
