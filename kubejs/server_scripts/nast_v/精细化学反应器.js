MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("mmcr:nast_v_chemistry")
        .pattern("AAAAAAAAAAAA", "            ", "            ", "            ", "            ", "BBB BBB     ", "DDD DDD     ", "XEX XEX     ", "XEX XEX     ", "XEX XEX     ", "DDD DDD     ", "FGF FGF     ", "FFF FFF     ", "            ", "            ", "            ", "            ", "            ", "            ")
        .pattern("AAAAAAAAAAAA", "B B B B     ", "BBBBBBB     ", "B B B B     ", "B B B B     ", "BBBBBBB     ", "DDD DDD     ", "X X X X     ", "X X X X     ", "X X X X     ", "DGD DGD  DDD", "FGF FGF  DHD", "FFF FFF     ", "            ", "            ", "            ", "         DHD", "         DDD", "            ")
        .pattern("AAAAAAAAAAAA", "            ", "            ", "            ", "            ", "BBB BBB     ", "DDD DDD     ", "XXX XXX     ", "XGG XGX     ", "XXX XXX     ", "DDD DDD  DDD", "         FHF", "         FFF", "         FFF", "         FFF", "         FFF", "         FHF", "         DDD", "            ")
        .pattern("AAAAAAAAAAAA", "         B B", "         BBB", "         B B", "  DDDDD  B B", "  FFFFF  B B", "  FFFFF  B B", "  FFFFF  B B", "  GFFGF  BBB", "  FFFFF  BGB", "  DDDDD  DID", "         FIF", "         FIF", "         FIF", "         FIF", "         FIF", "         FIF", "         DID", "          I ")
        .pattern("AAAAAAAAAAAA", " DD   DD    ", " BB   BB    ", " JB   BJ    ", " JXXXXXJ    ", " BXXXXXB    ", " BXXXXXB    ", " BXXXXXB    ", " BGXXGXB    ", " BXXXXXB  G ", " JXXXXXJ DDD", " JXXXXXJ FFF", "         FFF", "         FFF", "         FFF", "         FFF", "         FFF", "         DDD", "          I ")
        .pattern("AAAAAAAAAAAA", " BB   BB    ", " BB   BB    ", " BBKKKBB    ", "DXXXXXXXD   ", "FXX   XXF   ", "FXX LLXXF   ", "FXX   XXF   ", "FXG   XXF   ", "FXX   GGGGG ", "DXX   XXD   ", " XXXXXXX    ", "   KKK      ", "            ", "            ", "            ", "            ", "            ", "          I ")
        .pattern("AAAAAAAAAAAA", "            ", "            ", "  KKKKK     ", "DXXXXXXXD   ", "FX     XF   ", "FXL L  XF   ", "FX     XF   ", "FX     XF   ", "FXLL   XF   ", "DX     XD   ", " XXXXXIX    ", "  KKKKI     ", "   MMMI     ", "   NNNI     ", "   DODI     ", "   DODI     ", "   FFFI     ", "      IIIII ")
        .pattern("AAAAAAAAAAAA", "         BBB", "    I    DDD", "  KKIKK  FFO", "DXXXIXXXDFFO", "FX  P  XHHHO", "FXLLPLLXFDHD", "FX  P  XF H ", "FX  P  XF H ", "FX LPL XHHH ", "DX  P  XD   ", " XXXPXXX    ", "  KKPKK     ", "   MPM      ", "   NPN      ", "   DOD      ", "   DOD      ", "   FFF      ", "            ")
        .pattern("AAAAAAAAAAAA", "         BBB", "    I    DDD", "  KKKKK  FFO", "DXXXXXXXDFFO", "FX     XFFFO", "FX  L LXFDDD", "FX     XF   ", "FX     XF   ", "FX   LLXF   ", "DX     XD   ", " XXXXXXX    ", "  KKKKK     ", "   MMM      ", "   NNN      ", "   DOD      ", "   DOD      ", "   FFF      ", "            ")
        .pattern("AAAAAAAAAAAA", " BBMMMBB BBB", " BBMIMBB DDD", " BBMMMBB OOO", "DXXXXXXXDOOO", "FXX   XXFOOO", "FXXLL XXFDDD", "FXX   XXF   ", "FXX   XXF   ", "FXX   XXF   ", "DXX   XXD   ", " XXXXXXX    ", "   KKK      ", "            ", "            ", "            ", "            ", "            ", "            ")
        .pattern(" AAAAAAAAAA ", " DDBBBDD    ", " BBBBBBB    ", " JBBBBBJ    ", " JXXXXXJ    ", " BXEEEXB    ", " BXEEEXB    ", " BXEEEXB    ", " BXEEEXB    ", " BXEEEXB    ", " JXXXXXJ    ", " JXXXXXJ    ", "            ", "            ", "            ", "            ", "            ", "            ", "            ")
        .pattern("  AACAA     ", "            ", "            ", "            ", "  DDDDD     ", "  F   F     ", "  F   F     ", "  F   F     ", "  F   F     ", "  F   F     ", "  DDDDD     ", "            ", "            ", "            ", "            ", "            ", "            ", "            ", "            ")
        .set('X', api.block('gt_deco_materials:stainless_steel_corrosion_resistant_casing'))
        .set('A', api.anyOf(
            api.block('gt_deco_materials:high_strength_concrete'),
            api.anyOfItemPorts(),
            api.anyOfFluidPorts(),
            api.anyOfChemicalPorts(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController()))
        .set('B', api.block('gt_deco_materials:load_bearing_structural_steel_casing'))
        .set('D', api.block('gt_deco_materials:cyan_large_metal_sheet'))
        .set('E', api.block('gt_deco_materials:laminated_glass'))
        .set('F', api.block('gt_deco_materials:clean_machine_casing'))
        .set('G', api.block('gt_deco_materials:ptfe_pipe_casing'))
        .set('H', api.block('gt_deco_materials:coolant_pip_casing'))
        .set('I', api.block('gt_deco_materials:chemical_corrosion_resistant_pipe_casing'))
        .set('J', api.block('gt_deco_materials:high_strength_support_mechanical_casing'))
        .set('K', api.block('gt_deco_materials:pressure_containment_casing'))
        .set('L', api.block('gt_deco_materials:reaction_safe_mixing_casing'))
        .set('M', api.block('gt_deco_materials:peek_wear_resistant_mechanical_housing'))
        .set('N', api.block('gt_deco_materials:stainless_steel_gearbox'))
        .set('O', api.block('gt_deco_materials:heat_vent'))
        .set('P', api.block('gt_deco_materials:high_strength_support_spindle'))
        .controller('C')
        .build()
})
