ItemEvents.modifyTooltips(event => {
    event.add('mmcr:distillation_plant_controller', [
        Text.gold('『 蒸馏工厂控制器 』').bold(true),
        Text.gold('多方块结构中间的基础机械外壳').bold(true),
        Text.gold('可替换为：流体,输入输出端口').bold(true),
        Text.gold('能量输入端口、工厂控制器、并行器').bold(true),
        Text.gray('热力蒸馏塔高效率机器。'),
        Text.darkPurple('使用终端一键搭建'),
        Text.darkPurple('多方块结构')
    ])
 event.add('mmcr:in-process_plant_controller_controller', [
        Text.gold('『 再处理工厂控制器 』').bold(true),
        Text.gold('物品输入端口仅可从顶部中心位置放置').bold(true),
        Text.gold('其他外壳方块可替换为：').bold(true),
        Text.gold('流体输入端口、物品输出端口').bold(true),
        Text.gold('能量输入端口、工厂控制器、并行器').bold(true),
        Text.gray('再处理机的高效率版本'),
        Text.darkPurple('使用终端一键搭建'),
        Text.darkPurple('多方块结构')
    ])
event.add('mmcr:flow_chemical_plant_controller_controller', [
        Text.gold('『 流化工厂制器 』').bold(true),
        Text.gold('中间3*3区块可替换为其他端口').bold(true),
        Text.gold('需要能量输入 物品流体输入输出才可以成型').bold(true),
        Text.gold('可以使用并行和工厂控制器').bold(true),
        Text.gray('流化器的高效率版本'),
        Text.darkPurple('使用终端一键搭建'),
        Text.darkPurple('多方块结构')
    ])

 event.add('mmcr:extreme_assembly_controller', [
        Text.gold('『 极限装配控制器 』').bold(true),
        Text.gold('玻璃区域可替换其他端口').bold(true),
        Text.gold('能量输入只支持ME通量输入接口 ').bold(true),
        Text.gray('制造恒星科技必备的机器'),
        Text.darkPurple('使用终端一键搭建'),
        Text.darkPurple('多方块结构')
    ])

 event.add('mmcr:fission_reactor_controller_controller', [
        Text.gold('『 通用裂变反应堆控制器 』').bold(true),
        Text.gold('玻璃区域可替换其他端口').bold(true),
        Text.gold('最高支持65535并行').bold(true),
        Text.darkPurple('使用终端一键搭建'),
        Text.darkPurple('多方块结构')
    ])

 event.add('mmcr:crucible_controller', [
        Text.gold('『 坩埚 』').bold(true),
        Text.gold('非框架区域可替换其他端口').bold(true),
        Text.gold('支持线程和并行').bold(true),
        Text.darkPurple('使用终端一键搭建'),
        Text.darkPurple('多方块结构')
    ])

 event.add('mmcr:fuel_production_plant_controller', [
        Text.gold('『 燃料生产工厂 』').bold(true),
        Text.gold('玻璃区域可替换其他端口').bold(true),
        Text.gold('支持线程和并行').bold(true),
        Text.darkPurple('使用终端一键搭建'),
        Text.darkPurple('多方块结构')
    ])
 event.add('mmcr:new_age_crystal_catalysis_factory_controller', [
        Text.gold('『 新时代水晶催化工厂 』').bold(true),
        Text.gold('网格区域区域可替换其他端口').bold(true),
        Text.gold('支持线程').bold(true),
        Text.darkPurple('使用终端一键搭建'),
        Text.darkPurple('多方块结构')
    ])
 event.add('mmcr:advanced_component_assembly_machine_controller', [
        Text.gold('『 高级元件组装机 』').bold(true),
        Text.gold('制作高级元件的机器').bold(true),
        Text.gold('制作普通的元件更便宜').bold(true),
        Text.gold('外壳方块可替换其他端口').bold(true),
        Text.gold('支持线程和并行').bold(true),
        Text.darkPurple('使用终端一键搭建'),
        Text.darkPurple('多方块结构')
    ])
 event.add('mmcr:super_charging_controller', [
        Text.gold('『 超级充能台 』').bold(true),
        Text.gold('高效率的充能装置').bold(true),
        Text.gold('网格区域可替换其他端口').bold(true),
        Text.gold('支持线程和并行').bold(true),
        Text.darkPurple('使用终端一键搭建'),
        Text.darkPurple('多方块结构')
    ])

event.add('mmcr:nast_viii_fold_port_controller',[
    Text.gold('你应该从控制器背面观察这个巨构')
])





})
