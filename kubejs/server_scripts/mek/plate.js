// ============================================================================
// 压印（Stamping）：任意 #c:ingots/<材料> -> 对应的 #c:plates/<材料>
// 配方类型：mekmm:stamper（Mekanism: More Machine 1.4.1）
// 模具/催化剂：gt_deco_materials:plate_casting_mold（不消耗）
//
// 输出限制：**只有 alltheores 的板才允许作为输出**；
// 某个材料在 c:plates/<材料> 里没有 alltheores 的板时，直接跳过该材料。
//
// 注意：KubeJS 7.2 的 Rhino 有一个坑 —— 在循环体/if/try 之类的嵌套块里用
// const / let 声明变量，会被错误地提升成重复的 var，报
// "TypeError: redeclaration of var xxx"。所以本脚本一律用 var，
// 并且变量都在回调函数作用域里声明。
//
// 生成策略：
//  1) 首选按标签：遍历 c:plates/<材料>，存在 c:ingots/<材料> 就生成一条，
//     主料写成 {"tag":"c:ingots/<材料>"}，同材料所有锭都能吃。
//  2) 若运行时标签没绑定（生成 0 条），退化为按物品 ID 命名规则配对：
//     xxx_ingot / ingot_xxx  <->  xxx_plate / plate_xxx。
// ============================================================================

ServerEvents.recipes(event => {
  var $kjsBuiltIn = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  var $kjsRegistries = Java.loadClass('net.minecraft.core.registries.Registries')
  var $kjsTagKey = Java.loadClass('net.minecraft.tags.TagKey')
  var $kjsResLoc = Java.loadClass('net.minecraft.resources.ResourceLocation')
  var itemReg = $kjsBuiltIn.ITEM
  var moldId = 'useless_mod:metal_mold_plate'

  function tagKeyOf(id) {
    return $kjsTagKey.create($kjsRegistries.ITEM, $kjsResLoc.parse(id))
  }

  function idsOf(id) {
    var optional = itemReg.getTag(tagKeyOf(id))
    if (optional.isEmpty()) return []
    var holderSet = optional.get()
    var out = []
    var j
    for (j = 0; j < holderSet.size(); j++) {
      out.push(String(itemReg.getKey(holderSet.get(j).value())))
    }
    return out
  }

  // 只允许 alltheores 的板作为输出；没有则返回 null
  function pickPlate(ids) {
    var k
    for (k = 0; k < ids.length; k++) {
      if (String(ids[k]).startsWith('alltheores:')) return ids[k]
    }
    return null
  }

  function addRecipe(inputJson, plateId, recipeId) {
    event.custom({
      type: 'mekmm:stamper',
      input: inputJson,
      mold: { count: 1, item: moldId },
      output: { count: 1, id: plateId }
    }).id(recipeId)
  }

  // ---------- 1) 标签方式 ----------
  var allTags = itemReg.getTagNames().toList()
  var tagCount = 0
  var byTag = 0
  var i, location, namespace, path, material, plateIds, plateId

  for (i = 0; i < allTags.size(); i++) {
    location = allTags.get(i).location()
    tagCount++
    namespace = String(location.getNamespace())
    path = String(location.getPath())
    if (namespace !== 'c') continue
    if (!path.startsWith('plates/')) continue

    material = path.substring(7)
    if (material.length === 0) continue
    if (idsOf('c:ingots/' + material).length === 0) continue

    plateIds = idsOf('c:plates/' + material)
    if (plateIds.length === 0) continue

    plateId = pickPlate(plateIds)
    if (plateId === null) continue

    addRecipe({ count: 1, tag: 'c:ingots/' + material }, plateId, 'kubejs:stamping/tag/' + material.toLowerCase())
    byTag++
  }

  // ---------- 2) 命名规则兜底 ----------
  var byName = 0
  if (byTag === 0) {
    var ingots = {}
    var plates = {}
    var keys = itemReg.getKeys().iterator()
    var id, itemPath, ingotMaterial, plateMaterial

    while (keys.hasNext()) {
      id = String(keys.next())
      itemPath = id.substring(id.indexOf(':') + 1)

      ingotMaterial = null
      if (itemPath.endsWith('_ingot')) ingotMaterial = itemPath.substring(0, itemPath.length - 6)
      else if (itemPath.startsWith('ingot_')) ingotMaterial = itemPath.substring(6)
      if (ingotMaterial !== null && ingotMaterial.length > 0) {
        if (!ingots[ingotMaterial]) ingots[ingotMaterial] = []
        ingots[ingotMaterial].push(id)
        continue
      }

      plateMaterial = null
      if (itemPath.endsWith('_plate')) plateMaterial = itemPath.substring(0, itemPath.length - 6)
      else if (itemPath.startsWith('plate_')) plateMaterial = itemPath.substring(6)
      if (plateMaterial !== null && plateMaterial.length > 0) {
        if (!plates[plateMaterial]) plates[plateMaterial] = []
        plates[plateMaterial].push(id)
      }
    }

    var materialName, k2, ingotId, ingotPath
    for (materialName in ingots) {
      if (!plates[materialName]) continue
      plateId = pickPlate(plates[materialName])
      if (plateId === null) continue
      for (k2 = 0; k2 < ingots[materialName].length; k2++) {
        ingotId = ingots[materialName][k2]
        ingotPath = ingotId.substring(ingotId.indexOf(':') + 1)
        addRecipe({ count: 1, item: ingotId }, plateId, 'kubejs:stamping/name/' + materialName + '/' + ingotPath)
        byName++
      }
    }
  }

  console.info('[plate.js] item tags = ' + tagCount + ', recipes by tag = ' + byTag + ', recipes by name = ' + byName)
})
