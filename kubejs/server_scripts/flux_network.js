function setUnlimit(event) {
    let data = event.block.getEntityData()
    console.log(data)
    if (data != null) {
        if (!data.getBoolean('disable_limit')) {
            data.putBoolean('disable_limit', true)
            event.block.setEntityData(data)
        }
    }
}

BlockEvents.placed('fluxnetworks:flux_point', setUnlimit)
BlockEvents.placed('fluxnetworks:flux_plug', setUnlimit)
