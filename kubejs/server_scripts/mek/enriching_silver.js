// NAST-030：散料与粗银块按每 3 份粗银产 4 份银粉折算。
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanismsun:processing/silver/dust/from_raw_ore' })
})
