ServerEvents.recipes(event => {
    event.remove({ output: 'bigreactors:reinforced_reactorcasing' })
    event.shaped('bigreactors:reinforced_reactorcasing', [
    'ABA',
    'BCB',
    'ABA'
], {
    A: 'mekanismgenerators:fusion_reactor_frame',
    B: 'bigreactors:graphite_block',
    C: 'bigreactors:basic_reactorcasing',
    })
});
