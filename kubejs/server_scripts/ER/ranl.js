// 监听配方修改事件
ServerEvents.recipes(event => {
event.remove({ output: 'bigreactors:energizercasing' });
event.remove({ output: 'bigreactors:energizercontroller' });
event.remove({ output: 'bigreactors:energizerpowerport_fe' });
event.remove({ output: 'bigreactors:energizerpowerport_fe_active' });
event.remove({ output: 'bigreactors:energizerchargingport_fe' });
event.remove({ output: 'bigreactors:energizercomputerport' });
    event.shaped('bigreactors:yellorium_ingot', [
    ' A ',
], {
    A: Ingredient.of('#c:ingots/uranium').except('bigreactors:yellorium_ingot'),
});









});
