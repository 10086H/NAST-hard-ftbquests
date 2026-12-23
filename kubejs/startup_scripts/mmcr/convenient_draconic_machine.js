const { $ModifierDefinition } = require("@package/cn/howxu/mmcr/api/machine/definition");
const { $MachineModifier } = require("@package/cn/howxu/mmcr/api/machine/modifier");
const { $MMCRServerEventJS } = require("@package/cn/howxu/mmcr/compat/kubejs");
const { $MMCREvents } = require("@package/cn/howxu/mmcr/compat/kubejs");
const { $MMCRStartupEventJS } = require("@package/cn/howxu/mmcr/compat/kubejs");

// 龙之研究聚合机器 - 机器/等级/线圈方块注册
StartupEvents.registry('block', event => {
    event.create('draconicmachine:draconium_coil')
    event.create('draconicmachine:wyvern_coil')
    event.create('draconicmachine:draconic_coil')
    event.create('draconicmachine:chaotic_coil')
})

MMCREvents.startup(event => {
    // 等级类型
    const api = event.getAPI()
    event.createLevelType("draconicmachine:fusion_tier")
        .displayNameKey("level.draconicmachine.fusion_tier")
        .register()

    // 四个等级（priority 越大等级越高）
    event.createLevel("draconicmachine:tier_draconium")
        .type("draconicmachine:fusion_tier").priority(10)
        .state("draconicmachine:draconium_coil").register()
    event.createLevel("draconicmachine:tier_wyvern")
        .type("draconicmachine:fusion_tier").priority(20)
        .state("draconicmachine:wyvern_coil").register()
    event.createLevel("draconicmachine:tier_draconic")
        .type("draconicmachine:fusion_tier").priority(30)
        .state("draconicmachine:draconic_coil").register()
    event.createLevel("draconicmachine:tier_chaotic")
        .type("draconicmachine:fusion_tier").priority(40)
        .state("draconicmachine:chaotic_coil").register()

    event.createMachine("draconicmachine:convenient_draconic_machine")
        .displayNameKey("machine.draconicmachine.convenient_draconic_machine")
        .recipePool("draconicmachine:fusion")
        .appearance("laboratoryblocks:laboratory_block")
        .allowMultithreading()
        .allowParallelism()
        .maxParallelAmount(2147483647)
        .register()

    
})
