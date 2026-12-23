// DRILL-004. One fixed output per pool. Check depth at the start of each batch.
MMCREvents.startup(event => {
    const requiredDepth = {
        'mmcr:nast_v/a01': 1000,
        'mmcr:nast_v/a02': 1000,
        'mmcr:nast_v/a03': 1000,
        'mmcr:nast_v/b01': 1000,
        'mmcr:nast_v/b02': 1000,
        'mmcr:abyss_radiance': 1000,
        'mmcr:abyss_thermonuclear': 10000,
        'mmcr:abyss_shining': 100000,
        'mmcr:abyss_naquadah': 500000,
        'mmcr:abyss_dimensional_gas': 1000000,
        'mmcr:abyss_spectrum': 10000000
    }

    function canExtract(machine, minimum) {
        const level = machine.level()
        const bridges = machine.controller().couplerWorldPositions()
        if (bridges.size() !== 1) return false
        const bridgePos = bridges.iterator().next()
        if (!level.hasChunkAt(bridgePos)) return false
        const bridge = level.getBlockEntity(bridgePos)
        if (!bridge) return false
        const target = bridge.connectedHost().orElse(null)
        const owner = bridge.connectedModule().orElse(null)
        if (!target || !owner || !owner.pos().equals(machine.controllerPos())) return false
        if (!level.hasChunkAt(target.pos())) return false
        const host = level.getBlockEntity(target.pos())
        if (!host || !host.currentStructureSnapshot().formed()) return false
        const context = host.behaviorContext()
        if (String(context.machineId()) !== 'mmcr:abyss_drill') return false
        const storage = context.dataStorage()
        if (!storage) return false
        const value = storage.get('drilling_depth').orElse(null)
        if (!value || !(Number(value.value()) >= minimum)) return false
        // A downgrade preserves the saved depth but restricts access to the current tier.
        const levels = host.currentRuntimeSnapshot().foundLevelIds()
        for (let i = 0; i < levels.size(); i++) {
            var match = /^mmcr:abyss_tier_([1-5])$/.exec(String(levels.get(i)))
            if (match) return Math.pow(10, Number(match[1]) + 2) >= minimum
        }
        return false
    }

    let warned = false
    function checkDepth(behavior) {
        behavior.beforeStart(ctx => {
            try {
                var minimum = requiredDepth[String(ctx.recipeId())]
                if (minimum && canExtract(ctx.machineContext(), minimum)) return
            } catch (error) {
                if (!warned) {
                    warned = true
                    console.error('[DRILL-004] Cannot read connected drill: ' + error)
                }
            }
            ctx.cancel()
        })
    }

    event.createMachine('mmcr:abyss_extractor')
        .displayNameKey('mmcr:abyss_extractor')
        .appearance('somakeblocks:light_gray_concrete')
        .module()
        .recipePool(
            'mmcr:abyss_radiance',
            'mmcr:abyss_thermonuclear',
            'mmcr:abyss_shining',
            'mmcr:abyss_naquadah',
            'mmcr:abyss_dimensional_gas',
            'mmcr:abyss_spectrum'
        )
        .recipeBehavior(checkDepth)
        .register()

    event.createMachine('mmcr:abyss_industrial_extractor')
        .displayNameKey('mmcr:abyss_industrial_extractor')
        .appearance('gt_deco_materials:hyper_mechanical_casing')
        .module()
        .allowParallelism()
        .maxParallelAmount(2147483647)
        .allowMultithreading()
        .recipePool(
            'mmcr:nast_v_geology_rock',
            'mmcr:nast_v_geology_platinum',
            'mmcr:nast_v_geology_crystal',
            'mmcr:nast_v_prospect_oil',
            'mmcr:nast_v_prospect_brine'
        )
        .recipeBehavior(checkDepth)
        .register()
})
