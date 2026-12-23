// 龙之研究聚合工厂配方：由所有 draconicevolution:fusion_crafting 配方批量生成
// 单一配方池：全部 fusion_crafting 配方按 techLevel 只写入 mmcr:level 等级需求，等级由结构中的线圈方块决定
// 注意：KubeJS 2101 的 event.forEachRecipe 只遍历 datapack 里的原始配方，
//      脚本用 event.recipes.* / event.custom 添加的配方看不到，必须再从 event.addedRecipes 扫一遍。
ServerEvents.recipes(event => {
    var tierLevel = {
        draconium: 'draconicmachine:tier_draconium',
        wyvern: 'draconicmachine:tier_wyvern',
        draconic: 'draconicmachine:tier_draconic',
        chaotic: 'draconicmachine:tier_chaotic'
    }
    // 方案 A：只用一个配方池，分级完全由 mmcr:level 需求承担（等级越高可跑越多配方）
    var fusionPool = 'draconicmachine:fusion'
    var $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
    // 调试用：记录本脚本生成的 id，发现重复时打日志
    var seenIds = {}

    // 线圈方块与注魔器 1:1 互换
    var coilPairs = [
        ['draconicmachine:draconium_coil', 'draconicevolution:basic_crafting_injector'],
        ['draconicmachine:wyvern_coil', 'draconicevolution:wyvern_crafting_injector'],
        ['draconicmachine:draconic_coil', 'draconicevolution:awakened_crafting_injector'],
        ['draconicmachine:chaotic_coil', 'draconicevolution:chaotic_crafting_injector']
    ]
    for (var p = 0; p < coilPairs.length; p++) {
        var coil = coilPairs[p][0]
        var injector = coilPairs[p][1]
        var coilName = coil.split(':')[1]
        event.shapeless(coil, [injector]).id('draconicmachine:coil/' + coilName + '_draconicmachine')
        event.shapeless(injector, [coil]).id('draconicmachine:injector/' + coilName + '_draconicmachine')
    }

    // 把 DE 的物品/催化剂 JSON 转成 MMCR 的 item 需求
    function deIngredient(el) {
        var count = 1
        var consume = true
        var specEl = el
        if (el.isJsonObject()) {
            var o = el.getAsJsonObject()
            if (o.has('ingredient')) {
                specEl = o.get('ingredient')
                if (o.has('consume')) consume = o.get('consume').getAsBoolean()
            }
            if (o.has('count')) count = o.get('count').getAsInt()
        }
        if (specEl.isJsonObject() && specEl.getAsJsonObject().has('count')) count = specEl.getAsJsonObject().get('count').getAsInt()
        var spec = toItemSpec(specEl)
        if (spec == null) return null
        // 原配方物品若带数据组件，一并保留（写入 MMCR 需求的 components 谓词）
        var comps = findComponents(el)
        if (comps == null) comps = findComponents(specEl)
        return { spec: spec, count: Math.max(1, count), consume: consume, components: comps }
    }

    // 从 DE 物品 JSON（可能嵌在 ingredient / items 里）中找出数据组件
    function findComponents(el) {
        if (el == null || !el.isJsonObject()) return null
        var o = el.getAsJsonObject()
        if (o.has('components')) return o.get('components')
        if (o.has('ingredient')) return findComponents(o.get('ingredient'))
        if (o.has('items')) return findComponents(o.get('items'))
        return null
    }

    function toItemSpec(el) {
        if (el == null || el.isJsonNull()) return null
        if (el.isJsonPrimitive()) return { item: el.getAsString() }
        if (el.isJsonArray()) {
            var arr = []
            for (var i = 0; i < el.getAsJsonArray().size(); i++) {
                var spec = toItemSpec(el.getAsJsonArray().get(i))
                if (spec != null) arr.push(spec)
            }
            if (arr.length == 0) return null
            if (arr.length == 1) return arr[0]
            return arr
        }
        var o = el.getAsJsonObject()
        if (o.has('items')) return toItemSpec(o.get('items'))
        if (o.has('item')) return { item: o.get('item').getAsString() }
        if (o.has('tag')) return { tag: o.get('tag').getAsString() }
        return null
    }

    // 把一条 DE fusion_crafting 配方（KubeRecipe）转换成 MMCR 机器配方
    function convertFusion(recipe, fallbackId) {
        if (recipe == null || recipe.json == null) return false
        var json = recipe.json
        if (!json.isJsonObject()) return false
        var tierEl = json.has('techLevel') ? json.get('techLevel') : (json.has('tech_level') ? json.get('tech_level') : json.get('tier'))
        if (tierEl == null || tierEl.isJsonNull()) return false
        var tier = tierEl.getAsString().toLowerCase()
        if (!tierLevel[tier]) return false
        if (!json.has('result')) return false

        var requirements = []
        if (json.has('catalyst')) {
            var cat = deIngredient(json.get('catalyst'))
            if (cat != null) {
                var catReq = { type: 'minecraft:item', io: 'input', item: cat.spec, count: cat.count }
                if (cat.components != null) catReq.components = cat.components
                requirements.push(catReq)
            }
        }
        var ingredients = json.get('ingredients')
        if (ingredients != null && ingredients.isJsonArray()) {
            for (var i = 0; i < ingredients.getAsJsonArray().size(); i++) {
                var ing = deIngredient(ingredients.getAsJsonArray().get(i))
                if (ing == null) continue
                var req = { type: 'minecraft:item', io: 'input', item: ing.spec, count: ing.count }
                if (ing.components != null) req.components = ing.components
                if (!ing.consume) req.consume_chance = 0
                requirements.push(req)
            }
        }

        var energy = 0
        if (json.has('totalEnergy')) energy = json.get('totalEnergy').getAsDouble()
        else if (json.has('total_energy')) energy = json.get('total_energy').getAsDouble()
        // 配方耗时固定 1 秒（20 tick），每 tick 的 FE 消耗 = 总能量 / 20（1s = 20 tick）
        var tickTime = 20
        if (energy > 0) {
            requirements.push({ type: 'neoforge:energy', io: 'input', fe_per_tick: Math.ceil(energy / 20) })
        }

        // 等级需求：只有线圈等级 >= 配方等级时才解锁
        requirements.push({ type: 'mmcr:level', level_type: 'draconicmachine:fusion_tier', level: tierLevel[tier] })

        var res = json.get('result').getAsJsonObject()
        var outId = res.has('id') ? res.get('id').getAsString() : res.get('item').getAsString()
        var outCount = res.has('count') ? res.get('count').getAsInt() : 1
        var outStack = { id: outId, count: outCount }
        // 保留原配方结果上的数据组件（如 [custom_data=…]），否则产出会变成无组件的默认物品
        if (res.has('components')) outStack.components = res.get('components')

        // 输出必须写成 io:'output' 的 item 需求，MMCR 机器才会在完成后产出
        requirements.push({ type: 'minecraft:item', io: 'output', stack: outStack })

        // 生成唯一配方 id：脚本添加的配方用调用方给的序号 id；
        // 数据包配方用原配方 id（脚本添加的配方 recipe.id 会返回字符串 "null"，不能用）
        var baseId = fallbackId
        if (baseId == null) {
            var ridEl = recipe.id
            if (ridEl != null) {
                var rid = String(ridEl)
                var p = rid.indexOf(':') >= 0 ? rid.substring(rid.indexOf(':') + 1) : rid
                if (p != 'null' && p.length > 0) baseId = 'draconicmachine:fusion/' + p.split('/').join('_')
            }
        }
        if (baseId == null) baseId = 'draconicmachine:fusion/recipe'
        baseId = baseId + '_draconicmachine'

        if (seenIds[baseId]) console.info('[draconic fusion] DUPLICATE generated id: ' + baseId)
        seenIds[baseId] = true
        console.info('[draconic fusion] id=' + baseId + ' out=' + outId)

        // 用 ResourceLocation 对象设置 id（部分 KubeJS 版本上 .id(String) 不会真正写入 id）
        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: fusionPool,
            tick_time: tickTime,
            // 允许并行：机器侧 allowParallelism + maxParallelAmount 已开
            parallelized: true,
            max_threads: 65535,
            requirements: requirements
        }).id($ResourceLocation.parse(baseId))
        return true
    }

    // 第一遍：datapack 里的原始 DE 配方
    var packCount = 0
    event.forEachRecipe({ type: 'draconicevolution:fusion_crafting' }, recipe => {
        if (convertFusion(recipe, null)) packCount++
    })

    // 第二遍：本次 reload 中由脚本（event.recipes / event.custom）添加的 DE 配方
    var addedSnapshot = null
    if (event.addedRecipes != null) addedSnapshot = event.addedRecipes.toArray()
    var addedSeen = 0
    var candidates = 0
    var addedCount = 0
    if (addedSnapshot != null) {
        addedSeen = addedSnapshot.length
        for (var a = 0; a < addedSnapshot.length; a++) {
            var added = addedSnapshot[a]
            if (added == null) continue
            // 脚本添加的 KubeRecipe 此时 json 还没写入组件值。
            // 先强制序列化一次，把 catalyst/ingredients/result/techLevel 等键写进 json
            var aj = added.json
            if (aj == null || !aj.isJsonObject() || !aj.has('result') || !aj.has('ingredients')) {
                try {
                    added.serializeChanges()
                } catch (e) { }
                aj = added.json
            }
            if (aj == null || !aj.isJsonObject()) continue
            // 跳过我们自己生成的 mmcr 机器配方
            if (aj.has('requirements') || aj.has('recipe_pool')) continue
            // DE 聚合配方的特征字段
            if (!aj.has('result') || !aj.has('ingredients')) continue
            candidates++
            if (aj.has('catalyst') && convertFusion(added, 'draconicmachine:fusion/added_' + a + '_draconicmachine')) addedCount++
        }
    } else {
        console.info('[draconic fusion] event.addedRecipes 不可访问，脚本添加的聚合配方不会被转换')
    }
    console.info('[draconic fusion] datapack fusion recipes converted: ' + packCount + ', addedRecipes = ' + addedSeen + ', candidates = ' + candidates + ', script-added fusion recipes converted: ' + addedCount)
})
