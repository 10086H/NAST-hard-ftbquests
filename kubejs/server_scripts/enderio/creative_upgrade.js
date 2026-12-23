ServerEvents.recipes(event=>{


    event.custom({

 "type": "enderio:alloy_smelting",
  "energy": 4000000,
  "experience": 10.0,
  "inputs": [
    {
      "count": 1,
      "item":'enderio_evolution:stellar_batch_upgrade'
    },
    {
      "count": 1,
      "item":'treeoflight:super_machine_core'
    },
    
    
    {
      "count": 1,
      "item":'enderio_evolution:capacitor_piglich'
    }
  ],
  "output": {
    "count": 1,
    "id": 'enderio_evolution:creative_batch_upgrade'
  }


    }),
event.custom({

 "type": "enderio:alloy_smelting",
  "energy": 4000000,
  "experience": 10.0,
  "inputs": [
    {
      "count": 1,
      "item": 'treeoflight:super_machine_core'
    },
    {
      "count": 1,
      "item": 'enderio_evolution:stellar_stack_upgrade'
    },
    
    {
      "count": 1,
      "item":'enderio_evolution:capacitor_piglich'
    }
  ],
  "output": {
    "count": 1,
    "id": 'enderio_evolution:creative_stack_upgrade'
  }




})



})
