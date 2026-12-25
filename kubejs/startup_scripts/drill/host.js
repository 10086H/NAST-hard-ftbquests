// DRILL-006: stabilizer, upper depth (km), duration (seconds), power (FE/t).
const abyssDrillGrades = [
    ['nast_drill:superconducting_borehole_stabilizer', 1000, 300, 100000],
    ['nast_drill:gravitational_borehole_stabilizer', 10000, 900, 500000],
    ['nast_drill:phase_borehole_stabilizer', 100000, 1800, 2000000],
    ['nast_drill:dimensional_borehole_stabilizer', 1000000, 3600, 10000000],
    ['nast_drill:singularity_borehole_stabilizer', 10000000, 7200, 50000000]
]

// All horizontal faces share a panel, so the eight sockets need no facing rule.
StartupEvents.registry('block', event => {
    abyssDrillGrades.forEach(grade => {
        event.create(grade[0])
            .soundType(SoundType.METAL)
            .hardness(4)
            .resistance(6)
            .tagBlock(['minecraft:mineable/pickaxe'])
            .lightLevel(0.6)
            .parentModel('minecraft:block/cube_column')
            .textures({
                side: grade[0].replace(':', ':block/'),
                end: 'nast_drill:block/stabilizer_cap'
            })
    })
})

MMCREvents.startup(event => {
    const api = event.getAPI()
    const grades = abyssDrillGrades
    const depthKey = 'drilling_depth'
    const levelType = 'mmcr:abyss_tier'
    event.createLevelType(levelType)
        .displayNameKey('level.mmcr.abyss_tier')
        .register()
    grades.forEach((grade, i) => {
        event.createLevel(levelType + '_' + (i + 1))
            .type(levelType).priority(i + 1).state(grade[0]).register()
    })

    function display(ctx, message) {
        const line = Text.of(message)
        ctx.screenText().append('controller', 'mmcr:abyss_depth', line)
        ctx.jadeText().append('mmcr:abyss_depth', line)
    }

    function drill(ctx) {
        if (!ctx.isDue(20)) return
        const storage = ctx.dataStorage()
        if (!storage) return display(ctx, '缺少钻井数据存储器')
        const levels = ctx.controller().currentRuntimeSnapshot().foundLevelIds()
        let tier = 0
        for (let i = 1; i <= grades.length; i++) {
            if (levels.contains(levelType + '_' + i)) tier = i
        }
        if (!tier) return display(ctx, '未识别钻探等级')
        const grade = grades[tier - 1]
        const stored = storage.get(depthKey)
        let depth = stored.isPresent() ? Number(stored.get().value()) : 0
        if (!(depth >= 0 && depth <= grades[4][1] && depth === Math.floor(depth))) {
            return display(ctx, '钻井深度数据异常，已暂停')
        }
        let status = '达到深度上限'
        if (depth < grade[1]) {
            // Reconstruct completed seconds from integer km. Stage I alternates 3/3/4 km.
            var segment = 0
            while (depth >= grades[segment][1]) segment++
            var band = grades[segment]
            var start = segment === 0 ? 0 : grades[segment - 1][1]
            var span = band[1] - start
            var elapsed = Math.ceil((depth - start) * band[2] / span)
            var nextDepth = Math.min(band[1], start + Math.floor((elapsed + 1) * span / band[2]))
            var cost = band[3] * 20
            var io = ctx.ioPlan().addInput(api.energyRequirement('input', cost))
            // MMCR 0.2.4 commits only the plan cached by simulate().
            var plan = io.simulate()
            if (!plan.energySatisfied() || !plan.inputsSatisfied()) {
                var available = ctx.ioView().energyInput()
                var reason = available < cost ? '等待供电' : '扣电预检失败'
                return display(ctx, reason + ' · 可见 ' + available + ' FE，需 ' + cost + ' FE · ' + depth + ' / ' + grade[1] + ' km')
            }
            // MMCR commits these writes only after the energy plan succeeds.
            var result = io.commitData(tx => {
                storage.set(depthKey, nextDepth, tx)
            })
            if (result.successful()) {
                depth = nextDepth
                if (depth < grade[1]) status = '钻进中 · 第 ' + (segment + 1) + ' 段 · ' + band[3] + ' FE/t'
            } else {
                status = '扣电提交失败 · 需 ' + cost + ' FE'
            }
        }
        display(ctx, status + ' · ' + depth + ' / ' + grade[1] + ' km')
    }

    event.createMachine('mmcr:abyss_drill')
        .displayNameKey('mmcr:abyss_drill')
        .appearance('minecraft:iron_block')
        .host('mmcr:abyss_extractor', 'mmcr:abyss_industrial_extractor')
        .tickBehavior(behavior => behavior.serverTick(drill))
        .register()
})
