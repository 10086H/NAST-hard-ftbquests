MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure('mmcr:nast_vi_plasma')
        .pattern(" AAAAAAAAA ", " XXXXXXXXX ", "BDD DDD DDB", "BDD DDD DDB", "BDD EEE DDB", "BEE EEE EEB", "    EEE    ", "    EEE    ", "    XXX    ", "    XXX    ", "           ", "           ", "           ", "           ")
        .pattern("AAAAAAAAAAA", "XXXXXXXXXXX", "DEEEEEEEEED", "DEEBBBBBEED", "DFEGGGGGEFD", "EFEGGGGGEFE", " F GGGGG F ", " F GGGGG F ", " F EXGXE F ", " F  X X  F ", "           ", "           ", "           ", "           ")
        .pattern("AAAAAAAAAAA", "XXXXXXXXXXX", "EEEGGGGGEEE", "EEEBHHHBEEE", "EEE     EEE", "EFE     EFE", "  D     D  ", "  D     D  ", "  EEXXXEE  ", " F  XXX  F ", "           ", "           ", "           ", "           ")
        .pattern("AAAAAAAAAAA", "XXXXXXXXXXX", "XEEGGGGGEEX", "XBBHHHHHBBX", "BBG     GBB", "BBG     GBB", "BBG     GBB", "BBG III GBB", "BBEEIIIEEBB", " FFBBBBBFF ", " J  JJJ  J ", " J       J ", "           ", "           ")
        .pattern("AAAAAAAAAAA", "XXXXXXXXXXX", "XKEGGGGGEKX", "XKBHHHHHBKX", "DKG  L  GKD", "DKG  L  GKD", "DKG  L  GKD", "DKG ILI GKD", "BKEEILIEEKB", " KFBILIBFK ", " K  JKJ  K ", " KKK K KKK ", "   KKKKK   ", "    KKK    ")
        .pattern("AAAAAAAAAAA", "XXXXXXXXXXX", "XEEGGGGGEEX", "XBBHHHHHBBX", "BBG     GBB", "BBG     GBB", "BBG     GBB", "BBG III GBB", "BBEEIIIEEBB", " J BIIIB J ", " J  JJJ  J ", " J       J ", "           ", "           ")
        .pattern("AAAAAAAAAAA", "XXXXXXXXXXX", "XXXGGGGGXXX", " BBBHHHBBB ", " BB     BB ", " BB     BB ", " BB     BB ", "  B     B  ", "  EEEEEEE  ", "    BBB    ", "           ", "           ", "           ", "           ")
        .pattern("AAAAAAAAAAA", "XXXXXXXXXXX", "XXXXXHXXXXX", " DBBBHBBBD ", " DBMMMMMBD ", " DBMMMMMBD ", " DBMMMMMBD ", "  BMMMMMB  ", "  BBBBBBB  ", "           ", "           ", "           ", "           ", "           ")
        .pattern(" AAAAAAAAA ", " XXXGXGXXX ", " DNNJHJNND ", " DNN   NND ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ")
        .pattern("    AAA    ", "    GHG    ", "    JHJ    ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ")
        .pattern("    AAA    ", "    GCG    ", "    JJJ    ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ")
        .set('X', api.block('gt_deco_materials:load_bearing_structural_steel_casing'))
        .set('A', api.block('gt_deco_materials:creep_resistant_smelting_casing'))
        .set('B', api.block('gt_deco_materials:pi_high_temperature_insulation_mechanical_housing'))
        .set('D', api.block('gt_deco_materials:heat_vent'))
        .set('E', api.block('gt_deco_materials:high_temperature_smelting_casing'))
        .set('F', api.block('gt_deco_materials:coolant_pip_casing'))
        .set('G', api.anyOf(
            api.block('gt_deco_materials:inner_lining_of_smelting_furnace_casing'),
            api.anyOfItemPorts(),
            api.anyOfFluidInput(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController()))
        .set('H', api.block('minecraft:magma_block'))
        .set('I', api.block('gt_deco_materials:uruium_coil_block'))
        .set('J', api.block('gt_deco_materials:magnesium_oxide_ceramic_high_temperature_insulation_mechanical_block'))
        .set('K', api.block('gt_deco_materials:electric_power_transmission_casing'))
        .set('L', api.block('gt_deco_materials:plasma_heater_casing'))
        .set('M', api.block('gt_deco_materials:laminated_glass'))
        .set('N', api.block('gt_deco_materials:smelting_control_casing'))
        .controller('C')
        .build()
})
