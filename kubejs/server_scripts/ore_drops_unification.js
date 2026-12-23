
LootJS.modifiers(event => {
    event.addBlockModifier('#c:ores').modifyLoot('#c:raw_materials', item => {
        const replacement = AlmostUnified.getVariantItemTarget(item);
     if (replacement.isEmpty()) {
            
            return item;
        }
        replacement.setCount(item.getCount());  
       
        return replacement;
    });
 event.addBlockModifier('modern_industrialization:deepslate_bauxite_ore').modifyLoot('modern_industrialization:bauxite_dust', item => {
      return 'alltheores:raw_aluminum'
    });

 event.addBlockModifier('modern_industrialization:bauxite_ore').modifyLoot('modern_industrialization:bauxite_dust', item => {
      return 'alltheores:raw_aluminum'
    });



    
});