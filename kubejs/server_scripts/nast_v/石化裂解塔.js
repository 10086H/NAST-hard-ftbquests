MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("mmcr:nast_v_cracking")
        .pattern("AAAAAAAAAA  ", "B     X X   ", "B     XDX   ", "      X X   ", "      X X   ", "      X X   ", "     XX XX  ", "     EEEEE  ", "      X X   ", "      X X   ", "      X X   ", "      X X   ", "     XX XX  ", "     EEEEE  ", "      X X   ", "      X X   ", "      X X   ", "      X X   ", "     XX XX  ", "     EEEEE  ", "            ", "            ", "            ", "            ", "            ")
        .pattern("AAAAAAAAAAA ", "B     XXX   ", "B     XDX   ", "      FFF   ", "      GFG   ", "      GFG   ", "    XXFFFXX ", "    EEGGGEE ", "      GGG   ", "      GGG   ", "      GFG   ", "      GFG   ", "    XXFFFXX ", "    EEGGGEE ", "      GGG   ", "      GGG   ", "      GFG   ", "      GFG   ", "    XXFFFXX ", "    EEXGXEE ", "      XGX   ", "      GGG   ", "            ", "            ", "            ")
        .pattern("AAAAAAAAAAA ", "BXXX XXXXX  ", "BX X XXDXX  ", " X X FFFFF  ", " FFF GG GG  ", " HHH GGIGG  ", " HHHXFF FFX ", " HHHEGG GGX ", " HHH GGIGG  ", " HHH GG GG  ", " FFF GG GG  ", "     GGIGG  ", "    XFF FFX ", "    EGG GGXX", "     GGIGG  ", "     GG GG  ", "     GG GG  ", "     GGIGG  ", "    XFF FFX ", "    EGG GGXX", "     GGIGG  ", "     GGGGG  ", "      FFF   ", "            ", "            ")
        .pattern("AAAAAAAAAAA ", "BXXX XXXXX  ", "BX X X D X  ", " X X FFDFF  ", " FFF G   G  ", " HHH G IIG  ", " HJJJJ   FX ", " HJHEG   GX ", " HJH GII G J", " HJH G   G J", " FJF G   G J", "  JJJJ IIG J", "     F   FXJ", "    EG   GXJ", "     GII G J", "     G   G J", "     G   G J", "     G IIG J", "     F   FXJ", "    EG   GXJ", "     GII G J", "     GG  G J", "      FJF  J", "       J   J", "       JJJJJ")
        .pattern("AAAAAAAAAAA ", "BXXX XXXXX  ", "BX X XX XX  ", " X X FFFFF  ", " FFF GG GG  ", " HHH GGIGG  ", " HHHXFF FFX ", " HHHEGG GGX ", " HHH GGIGG J", " HHH GG GG  ", " FFF GG GG  ", "     JGIGG  ", "    XFF FFX ", "    EGG GGXX", "     GGIGG  ", "     GG GG  ", "     GG  G  ", "     GGIGG  ", "    XFF FFX ", "    EGG GGXX", "     GGIGG  ", "     GGGGG  ", "      FFF   ", "            ", "            ")
        .pattern("AAAAAAAAAAA ", "B     XXX   ", "B     XXX   ", "      FFF   ", "      GGG   ", "      GGG   ", "    XXFFFXX ", "    EEGGGEE ", "      GGG  J", "      GGG   ", "      GGG   ", "     JGGG   ", "    XXFFFXX ", "    EEGGGEE ", "      GGG   ", "      GGG   ", "      GGD   ", "      GGG   ", "    XXFFFXX ", "    EEGGGEE ", "      GGG   ", "      GGG   ", "            ", "            ", "            ")
        .pattern("AAAAAAAAAAA ", "XXXXXXX    X", "BKKKKKX    X", "XLLLLLX    X", "XLLLLLX    X", "XLLLLLX    X", "XLLLLLX XXXX", "XLLLLLXXXXXX", "XLLLLLX    J", "XLLLLLX     ", "LLLLLLL     ", " FFFFJ      ", " FFFXXX XX  ", " FFF EEXXX  ", " EEE        ", " FFF        ", " FFF    D   ", " EEE        ", " MMM XX XX  ", "     EEEEE  ", "            ", "            ", "            ", "            ", "            ")
        .pattern("AAAAAAAAAAAA", "XXXXXXX     ", "BKKKKKK D   ", "FNNNNNF D   ", "FN NNNF H   ", "FN NNNF H   ", "FN NNNF H   ", "FN NNNFXH   ", "FN NNNF H  J", "FN NNNF H   ", "LL LLLL H   ", " F FFJ  H   ", " F FX   H   ", " F F   XHX  ", " E E    H   ", " F F    D   ", " F F    D   ", " E E        ", " M M        ", "            ", "            ", "            ", "            ", "            ", "            ")
        .pattern("AAAAAAAAAAAA", "XXXXXXX X X ", "JKKKKKK D X ", "JNNNNNF X X ", "J    JFFGGGF", "J    JMFGGGF", "J    JMFGGGF", "J    JM MMM ", "J    JF    J", "J    JF     ", "JLLLLJL     ", "JJFFFJ      ", " FFFX       ", " FFF        ", " EEE        ", " FFF        ", " FFF        ", " EEE        ", " MMM        ", "            ", "            ", "            ", "            ", "            ", "            ")
        .pattern("AAAAAAAAAAAA", "XXXXXXX X X ", "KKKKKKK D D ", "FNNNNNF X D ", "FNNNNJFFGGDF", "MNNNNNMFGGGJ", "MNNNNNMFGGGJ", "MNNNNNM MMMJ", "FNNNNNF    J", "FNNNNNF     ", "ELLLLLE     ", " JFFFF      ", " XXXX       ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ")
        .pattern("AAAAAAAAAAAA", "XXXXXXX X X ", "KKKKKKK D D ", "FNNNNNF XXX ", "FJJJ JFOGGGO", "FJ J JFOGGGO", "FJ J JFOGGGO", "FJ J JF MMM ", "FJ J JF     ", "FJ JJJF     ", "EJLLLLE     ", " JFFFF      ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ")
        .pattern("AAACAAAAAAA ", "XXXXXXX     ", "XKKKKKX D D ", "OEEEEEO     ", "OPPPPPO MMM ", "XPPPPPX MMM ", "XPPPPPX MMM ", "XPPPPPX     ", "XPPPPPX     ", "XPPPPPX     ", "EEEEEEE     ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ")
        .set('X', api.block('gt_deco_materials:load_bearing_structural_steel_casing'))
        .set('A', api.anyOf(
            api.block('gt_deco_materials:high_strength_concrete'),
            api.anyOfItemPorts(),
            api.anyOfFluidPorts(),
            api.anyOfChemicalPorts(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController()))
        .set('B', api.block('gt_deco_materials:industrial_steam_casing'))
        .set('D', api.block('gt_deco_materials:tungstensteel_pipe_casing'))
        .set('E', api.block('gt_deco_materials:orange_large_metal_sheet'))
        .set('F', api.block('gt_deco_materials:oxidation_resistant_hastelloy_n_mechanical_casing'))
        .set('G', api.block('gt_deco_materials:stainless_steel_corrosion_resistant_casing'))
        .set('H', api.block('gt_deco_materials:insulation_tile_mechanical_block'))
        .set('I', api.block('gt_deco_materials:stainless_evaporation_casing'))
        .set('J', api.block('gt_deco_materials:oil_gas_transportation_pipe_casing'))
        .set('K', api.block('gt_deco_materials:steel_firebox_casing'))
        .set('L', api.block('gt_deco_materials:heat_insulation_tile_casing'))
        .set('M', api.block('gt_deco_materials:heat_vent'))
        .set('N', api.block('gt_deco_materials:firebricks'))
        .set('O', api.block('gt_deco_materials:high_strength_support_mechanical_casing'))
        .set('P', api.block('gt_deco_materials:laminated_glass'))
        .controller('C')
        .build()
})
