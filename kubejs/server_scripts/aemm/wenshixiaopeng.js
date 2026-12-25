ServerEvents.recipes(event=>{

event.remove({output:"ae2mm:ae_pot"})
event.shaped('ae2mm:ae_pot',[
'CEC',
'DBD',
'CAC'
],
{
"A":'ae2:controller',
"B":'industrialforegoing:simulated_hydroponic_bed',
"C":'ifeu:speed_addon_4[titanium:augments={Speed:5.0f}]',
"D":'ifeu:efficiency_addon_4[titanium:augments={Efficiency:0.6f}]',
"E":'ifeu:processing_addon_4[titanium:augments={Processing:5.0f}]'
}

)


})