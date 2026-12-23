ServerEvents.recipes(event => {
    // 移除指定的转化配方
    event.remove({ id: 'productivebees:bee_conversion/myriadcreations' });
    event.remove({ output: 'productivebeesgenesis:mek_apiary' });
    //
    event.shaped('productivebeesgenesis:mek_apiary', [
    'ABA',
    'CDC',
    'ABA',
], {
    A: 'productivelib:upgrade_productivity_4',
    B: 'mekanism_extras:supreme_control_circuit',
    C: 'enderio_evolution:stellar_alloy_ingot',
    D: '#productivebees:advanced_beehives',
    })

















});
