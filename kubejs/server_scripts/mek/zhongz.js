ServerEvents.recipes(event => {
    event.remove({ output: 'mekmm:planting_station' });
    event.shaped('mekmm:planting_station', [
        'ABA',
        'CFD',
        'AEA'
    ], {
        A: 'industrialforegoing:simulated_hydroponic_bed',
        B: 'ifeu:efficiency_addon_6[titanium:augments={Efficiency:0.39999998f}]',
        C: 'ifeu:speed_addon_6[titanium:augments={Speed:7.0f}]',
        D: 'ifeu:processing_addon_6[titanium:augments={Processing:7.0f}]',
        E: 'ifeu:thread_addon_6',
        F: 'industrialforegoing:machine_frame_supreme'

    });
    

 });
