// NAST-013：按源配方 ID 移除，兼容机器从配方管理器读取。
ServerEvents.recipes(event => {
    event.remove({ id: 'ae2cs:aggregator/glowstone_dust' })
    event.remove({ id: 'ae2cs:aggregator/gunpowder' })
    event.remove({ id: 'ae2cs:aggregator/redstone' })
})
