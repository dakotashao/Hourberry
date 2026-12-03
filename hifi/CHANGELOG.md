# Hourberry hi-fi · 改动记录

hi-fi 从 `core/index.html` 复制而来，屏幕、逻辑、文案跟 core 一样。视觉按 Figma「final screens」页（1932:19017）和 `research/HIFI-STYLE.md`。core 和 RULES.md 没有动。

## 11/25 · 第一版

### 视觉
- 主色 #4A3FD8（浅底 #EDECFB），主按钮、选中、Tab、chip 都用它。角标改成红色。大标题用 SF Pro Rounded。
- 头像全部换成 Figma 的方块果子（5 种）。每个人固定一种果子：Jess 草莓、Sam / Noor / Bea 金莓、Lena / Ana 树莓、Kai / Ren / Theo 黑莓、你和 Priya 蓝莓、Omar 草莓。
- 列表行只显示 host 一个果子（11/24 定）。
- 局卡片（Discover、Plan card）照 Figma M11 / M17 排版：顶部浅色底跟 host 的果子颜色，一排人，你的座位 ≤2 时变成深色胶囊，"为什么跟你有关"用主色浅底。
- 局页面的人：host 放在灰色块里写 HOST，"You" 用主色。
- 路线图改成主色实线。
- Make a plan 的每一项改成带图标的灰色胶囊；Note 改成标题加灰色输入框。
- 加载页：5 颗方块果子飞进来凑成一串。

### 插画（`hifi/assets/`，从 Figma 导出）
- 附近没有局：Looking for plans；Plans 空：Nothing coming up；不满 18：Not ripe yet；Hold phones / Contacts / 加好友成功：Hold phones、Find friends、New friend；Discover 用完：Do not disturb；还座位：Left the plan；Recap：Rooftop（其它场景先显示一排果子）。
- 还没有朋友：Free now；还没有聊天：Cozy seat（这两个 Figma 里没有指定，我先选的）。

### 结构（照 Figma 加的）
- Plans：Invites 放到 Upcoming / Past 上面，两个 tab 都显示。
- 自己发起的局：空座位显示成 Invite 圆圈，点了打开分享面板。
- Recap 的 Message 用主色按钮。

### 捏果子
- 果子换成 5 颗默认果子，用 wk08 avatar kit 的全身图。
- Top：kit 的 5 顶帽子（Frog bucket hat、Newsboy cap、Knit earflap hat、Graduation cap、Bunny ears），后两个是 Premium。
- Background：Figma 的 6 个底色。
- Color / Face / Extras：显示 Coming soon，等有了 5 颗果子都能用的图再开。
- 去掉 Big / On map 切换，换成 Figma 的一句说明。
- 新用户默认是蓝莓。

### 没做的
- Hosting 页的 "Manage people" 一行：core 里没有对应的动作，没加。
- core 里本来就有一个报错（`Cannot read properties of undefined (reading 'n')`），hi-fi 也有，没修。

## 11/25 · 第二轮（Dakota 的反馈）
- 你作为头像出现的地方（地图左上、个人页、Edit profile、Your code、Premium）一律显示原始的方块果子；全身加帽子的样子只在捏果子页和个人页的 "Your berry" 卡片里出现（照 Figma G10 加的卡片）。
- 修了全身果子压到文字上的问题（Edit profile 等）。
- 修了 Profile badges 页上面三格被拉成 280 高：我新加的类名 `bprev2` 和 core 的徽章类名重名了。同时查了全部新类名，又改了两个重名的（`sqb` → `hbq`，局页面 host 格 `bhost` → `bhost2`）。
- 删掉 Edit profile 里的 "Currently obsessed with"，徽章里对应的那一个也删了。

## 11/25 · 第三轮
- 个人页顶部改成你的真果子（全身，带你选的帽子），不管捏没捏过。
- 地图左上角你的头像改成圆形。
- 捏果子页恢复 core 的 Big / On map 切换；On map 显示地图 pin 和聊天里的小方块脸，选了帽子时提示"小尺寸不显示"。
- 捏果子页预览和选项格子的比例重调，帽子和腿都不再被裁。

## 11/25 · 第四轮
- 果子全身图重新从 Figma 导出成 2 倍（720×700），按每颗果子自己的轮廓居中，换帽子不跳；去掉了把图挤扁的宽度限制。
- "Your berry" 卡片里显示完整的果子；Discover 按钮的卡片图标改成白色。
- 徽章用方案 A：彩色小图标块 + 一行大字 + 一行说明，每个徽章同样三格，全部对齐。文案改成短的：Leo’s / Go-to spot、2 / Places to go、6 / Introduced、Tacos / Down for、After 7 / Best time、5 / Hosted、8 / First to join。点开徽章还是看完整的。选中改成主色浅底 + 主色序号。
- 局卡片顶部的人改成固定网格（host 格 88 宽 + 三列等宽），不再顶出边；via Jess 单独一行；去掉卡片上方多余的空白。
- 地图右边 free 那一堆照 Dakota 给的图调整：胶囊加宽到 52，果子 40，统一叠 8，+ 是灰色圆。
- 所有给人看的 "N min walk / drive" 改成英里；地点页那个 "6 min" 按钮改叫 Directions。聊天里的 "10 min late" 这类是时间，不是距离，没动。
- 徽章插画：GPT 出的 7 张（`assets/bd-*.png`，用默认 5 颗果子；金莓多芽、草莓多籽的两张让它重画过）。徽章格子左上角放小图，点开的页面顶部放大图。
- 地点页按钮用方案 A：一个主按钮 Plan here + Directions / Want to go / Save 三个一样大的次要按钮。图标默认线条，选中（想去、已保存）变实心 + 主色浅底。
- 徽章格子里的小图改成单个物件的图标（GPT 一张图出 7 个，同大小同基线，`assets/bi-*.png`）；点开的大图保留果子场景。
- 个人页徽章格子内容居中（图标 / 大字 / 说明）。
- 叠在一起的果子（free 那一堆、两三个人叠着的头像，比如 "Lena, Kai"、Spots 列表、Make a plan 的 with / from）改成简化方块：只有颜色和眼睛，中间一圈白边隔开；单独出现的头像还是完整方块（带叶子、星、翅膀角）。
- 捏果子页：选项改成一行 3 个、图更大、果子视觉居中；预览里果子居中在 Big / On map 下面的区域。
- 个人页去掉果子上的铅笔；进捏果子的主入口是 "Your berry" 卡片（点果子本身也能进）。
- Premium 页顶部换成 Figma M16 的 "Premium · hug star"（方块蓝莓抱星星），3 倍导出成 `assets/prem-hug.png`。
- Plans 主页定版（Dakota 11/25）：Upcoming / Past 放最上面，做成整行的分段控件；Invites 只出现在 Upcoming 里；邀请卡的 Join / Not this time 两个按钮等宽占满一行。左边导航删掉 "Plans · old version" 和 "Plans · v2 (calendar)"，Plans 只用这一版。
- 以上第一次提交：`5c80ac9`。

## 11/25 · 第五轮
- 局卡片顶部改成 Dakota 定的样子（Discover、地图上点开的卡片、邀请点开的卡片都用这一个）：host 的留言气泡（带小尖角）→ host 那颗果子的跑步全身图 → "Noor is hosting" → 一行原因（"Jess’s in"）→ 一个白色胶囊：叠起来的头像 + "7 going · 2 seats left"，点胶囊看所有人。原来那排人 + Your seat 格子、主色的原因胶囊去掉了。
- 人数改成加减：中间大数字，左右 − / +，最少 2 人（或已选的人数 + 1），最多 12 人，下面一个 Done。
- Blocked and muted 空状态只写 "No one here."。
- 别人的个人页顶部换成他们带装饰的全身果子（帽子 + 底色），跟你自己的个人页一样，买的装饰别人看得到。原型里给每个朋友配了一套：Jess 青蛙帽、Sam 报童帽、Lena 护耳帽、Noor 兔耳（Premium）、Ana 学士帽等。
- 朋友页的 You two 收成一组：第一行是 "2 hangs · Last one Tue"（两个小方块果子），点开才展开每次见面；图标改小成 28；去掉大字和单独的彩色块。"Both want to go" 旁边有 Plan it，点了直接带上这个人和这个地方开新局。
- 修了局卡片胶囊里叠头像的直角白边和缝（多加了一圈白边）。查了所有叠头像的地方（地图 free、Spots、Make a plan、Recap、搜索），其它没问题。
- 以上第五轮提交：`94161f5`。

## 11/25 · 第六轮
- 个人页顶部（你自己的、朋友的、"别人眼里的你"预览）改成 Dakota 选的第一版小舞台：上浅下深的天空用果子的颜色（选了底色就用底色），一块弧形地面，几颗白色闪光；你的页面地面往下淡成白色，没有硬边。
- 以上第六轮提交：`9a65218`。

## 11/25 · 第七轮：矢量果子（队友的零件）
- 全身果子从 PNG 换成队友做的矢量零件（`hifi/berry-parts.js`）：五颗果子共用一个坐标系，帽子和耳机分前后层，戴在哪颗果子上都对齐、都清楚。交互和动画还是我们的（Big / On map、一行 3 个、Premium 提示和保留弹窗、小尺寸只显示方块脸、个人页小舞台）。
- Color 开了：只有自己果子的深浅（Default / Light / Soft / Deep / Dark，用队友的 HSL 调色），不能跨果子换色；四种特殊皮肤（Rainbow / Sugar sparkle / Gummy / Chocolate）是 Premium，跟免费颜色放在同一排圆点里。
- Face 开了：眼睛 7 种（Look / Happy / Curious / Look up / Excited / Sparkle / Sleepy，Dakota 挑的），嘴巴 4 种（None / Smile / Open / Calm）。
- Top：免费 青蛙帽、报童帽、护耳帽、蝴蝶结、牛仔帽；Premium 学士帽、兔耳、派对帽。
- Extras 开了：咖啡杯、猫眼墨镜、耳机、调色盘。
- 去掉了 Sugar sparkle 皮肤自带的三条动感线。
- 朋友们各配了一套（Jess 青蛙帽 + 笑眼，Noor 兔耳 + 闪亮眼，Kai 牛仔帽 + 墨镜，Sam 报童帽 + 耳机等）。
- 队友的"节日套装"（Sets）还没接，等 Dakota 定。
- 捏果子的选项格子只显示零件本身（帽子、配件裁到只剩零件；眼睛和嘴巴放在你果子颜色的圆里），Berry 标签还是显示整颗果子。嘴巴单独一个标签（Berry / Color / Eyes / Mouth / Top / Extras / Background）。Background 改成一排圆点，不放果子。
- 捏果子页往下滑时，预览固定在顶部并收成一条小的，标签栏也固定在它下面，不用滑回顶部就能看到效果、切换标签。
- Premium 的帽子改成：青蛙帽、报童帽、学士帽、兔耳（Dakota 定）；免费：护耳帽、蝴蝶结、牛仔帽、派对帽。
- 蓝莓头上的星星跟着身体颜色走（换深浅时用更深一档，巧克力配深棕），不再跟身体糊在一起；蓝莓的 Deep / Dark 降低饱和度，不再是电光蓝。
- 捏果子页的预览改成跟着手指收：预览先跟着内容往上滑 122px 再停住，里面的果子按滑动距离连续缩小，标签栏固定在下面；没有了"滑过某个点就切换"的跳动。
- Background 改成在小舞台（地球）上加东西，天空和地面的颜色一直跟着你的果子：Sparkles（默认）、Clouds、Flowers 免费；Night、Confetti、Rainbow 是 Premium。编辑页的预览也换成同一个舞台，个人页、朋友页显示你选的场景。格子里只显示场景本身。
- 捏果子页加了"重置"：改过东西时预览左上角出现一个小按钮，点了颜色、眼睛、嘴巴、帽子、配件、背景都回到默认（果子种类不变），提示条里有 Undo 可以撤回；不弹确认框。
- 修捏果子页的收起：预览卡从底边往上收（顶部和圆角保留，不再像被切掉），下面的内容一像素一像素跟着手指走（修了一处 margin 合并导致的 16px 跳动）；点选项时预览保持当前收起程度，不再先变大再缩小；"弹一下"的动画只作用在果子身上。
- 场景的地面画进场景图里，花、彩虹、云永远站在地面上；Flowers、Rainbow 重画得更细。
- Background 换成更有创意的场景，装饰是 GPT 画的（`assets/deco-*.png`，抠成透明叠在我们的舞台上，天空和地面颜色还是跟着果子）：Sparkles（默认）、Picnic、Golden hour（落日是一个钟面）免费；Pixel、Space（地面变成带陨石坑的小星球）、Rooftop（城市天台 + 一串小灯）Premium。
- 列表行加了线条图标（Settings、朋友页的 Mute / Restrict / Block / Report、局的菜单等）；填资料的行、通知开关不加。Edit profile 按钮加了铅笔图标，跟旁边的 Share 一致。
- What you're into：选中的标签有主色描边和对勾；最多 5 个，标题旁显示 3/5，选满再点会提示先去掉一个；点一下就保存（写明 "Saves as you tap"）；最后有 More，打开按分类排、能搜索的完整列表。
- Background 改成整张场景图（GPT 一整张画出地球、天空和装饰，`assets/scene-*.jpg`），先接好了 Space；Picnic / Golden hour / Pixel / Rooftop 画好前不显示，选了它们的人先显示默认的 Sparkles。Sparkles 还是我们自己画的，颜色跟着果子。
- 以上第七轮提交：`0992cde`。
- 果子的腿统一画在身体后面（草莓、蓝莓、黑莓、金莓原来腿压在身体上，换浅色时接缝很明显）。
- "Your berry" 卡片的小图按整颗果子（含帽子）裁切居中，不再偏、不再裁到腿。
- 五张整图场景全部接好：Picnic、Golden hour（免费），Pixel、Space、Rooftop（Premium）。每张都是 GPT 一次画出的完整画面（地球/地面、天空、装饰融在一起），果子站在中间空出来的地面上。
- 场景精简（Dakota：要简洁）：去掉 Golden hour 和 Rooftop；Picnic、Pixel、Space 换成极简版（大片纯色天空 + 一条干净的地面弧线 + 两样小装饰）。编辑页预览完整显示整张图，上方用同色天空补齐。
- 场景加到 12 个。简约（我们自己画，颜色跟着果子）：Sparkles、Bubbles、Hearts、Moon、Dots；整图（GPT 极简版）：Picnic、Beach 免费，Snow、Underwater、Desert、Pixel、Space 是 Premium。
- Background 默认改成 Auto：白天显示 Day（原 Sparkles），晚上（17 点到 5 点）显示 Night（原 Moon，天色更深 + 月亮）。Day、Night 也能单独选。Auto 的格子一半白天一半夜晚。
- 7 张整图场景换成 Dakota 在 Figma 里矢量化的版本（更清晰，960×600）。Underwater 改成海蓝渐变 + 光束，Beach 天空改成浅蓝、海改成青蓝，跟沙子分开；这两张的改色在 Figma 里她原图旁边的副本上。天空补色按新图重新取色。
- Background 的 Auto 现在跟 Appearance 走：Light 一直是白天，Dark 一直是晚上，System 按时间（17 点到 5 点算晚上）。
- 个人页舞台底部改成完整淡到白色，跟下面的白底接上，不再有一道边。
- Premium 页顶部的“抱星星”果子换成你自己的果子（形状和颜色都跟着变），星星和小手叠在上面，小手用果子的深色。
- 个人页舞台底部的渐变拉长、放缓，不再是一截突然变白。
- “Best time to catch me” 改成用户自己填：几天 + 时段（Mornings / Afternoons / After 7 PM），可以加到 3 段。徽章页去掉柱状图，换成跟 Go-to spot 一样的一行行（一段一行，月亮/太阳图标），点一行进编辑；说明改成 “Trevor’s usually free then.”；标题和徽章上的短字跟着填的内容变。
- 这个徽章的插画只留黑莓坐懒人沙发（去掉钟、月亮、星星）；徽章墙小图标去掉月亮星星，换成跟其他图标一样的三道小闪光。
- 列表行图标规则统一（参考 Instagram）：只有点进去会开新页面的行才有图标，开关和单选的行不放；同一组要么每行都有，要么都没有。通知设置页现在全部没有图标，之前只有 Time to leave 和 Morning recap 有。
- 兴趣还是只能从列表里选（同 Tinder / Bumble）。More 里搜不到时显示 “No match for …” 和 Suggest it：点了只是把这个词提交给我们（toast 提示），不会加进自己的兴趣；搜索框清空，列表回来。
- 以上提交：`689433a`。
- 兴趣图标：30 个兴趣各一个小物件图标（+ taco），Dakota 矢量化，整理在 Figma final screens「兴趣图标 · 整理好的」section，导出为 assets/in-<兴趣>.png（240×240）。按 28px 实测过，8 个太复杂的（Food、Cooking、Climbing、Beach、Parks、Board games、Study、Thrifting）用了简化版。
- 朋友主页 You two 的 “Both into” 那一行，图标换成第一个共同兴趣的图标（以前写死是 taco）；没有共同兴趣就不显示这一行。
- Go-to spot 和 Usually down for 两个徽章的大插画换成通用版：草莓靠着爱心定位针挥手 / 树莓比赞旁边两个对话泡泡，不再画具体的 taco。徽章墙上的 taco 小图标换成矢量化版本。
- 朋友主页的舞台也用淡到白色的地面渐变（之前是实心地面）。
- Background 去掉 Bubbles、Hearts、Dots 三个；朋友们原来用这三个的改成 Picnic、Space、Beach、Snow、Underwater、Pixel、Desert。
- 编辑页预览收起变矮时，地面左右两边缺一块：背景图改成铺满宽度（cover），两边不再露出天空。
- Chocolate 皮肤自带一道奶油色的嘴，跟选的 Mouth 叠在一起；现在去掉皮肤自带的那道，只显示选的嘴。
- Climbing 图标换成岩壁 + 4 个彩色岩点（Dakota 选的），暂时用 GPT 原图，待矢量化。
- 舞台地面颜色加深（白天也看得出地面），只在最底下一小段淡成白色，地面颜色露得更多。
- 地面渐变再调柔一点：颜色保留在上半段，往下慢慢过渡到白色，介于前两版之间。
- Plan 页（Details）顶部跟局卡片统一：去掉那排人头 + HOST，换成同一块卡片头（host 留言气泡 → host 跑步果子 → “Noor is hosting” → 原因 → 胶囊 “2 going · 3 seats left”）。点胶囊展开所有人列表（点人看个人；自己发的局最后一行 Invite someone）。

## 11/25 · 跟 core 同步（4b9dc8c，RULES §7 / §13 / §28）
- People 页去掉分组筛选标签；分组在朋友个人页的 Groups 里加减。
- 列表行的标题和第二行只占一行，太长用 “…”。
- Recap 第三版：插画 → 三格数据（berries / new / together）→ Who was there 一行 → Plan again → Save place / Chat。去掉 How was it、New to you、Also there。插画保留 hi-fi 的屋顶夜景。
- Who was there 弹层：新认识的排前面，每行脸 · 名字 · New / Friend · Add（没加的才有）· 小芽；第一次打开冒 “Want more of this?” 气泡。
- 小芽：Planted / Growing，加好友后自动长大，Close friends 不显示；种了的人的局排前面。小芽在 hi-fi 里是绿色。
- 个人页分朋友 / 非朋友：非朋友只有 Add，头部写 Met at…，没有分组和 Hide when I’m free，底部只有 Block / Report；私人设置里加 “Give X a sprout”。
- 局卡片和 Plan 页的 Everyone going 名单每行可点进个人页；群聊里别人的头像可点，26 → 30。
- Groups 改名 Lists（Dakota 定）并单独成页：People 搜索框下面一行 “Lists · Close friends, Climbing ›” → Lists 页（每个列表写名字、前三个人和人数；Close friends 带锁、排第一、不能删；右上 + 新建）→ 点进一个列表：名字可直接改、“Add people” 搜索加人、红色减号移出、底部 Delete list。New list 弹层：名字 + 搜索 + 已选的人排一行（带 ×）+ Suggested + All friends，按钮 “Create list · N”，没名字或没人时是灰的。个人页、Who sees you 里的 “Groups” 也改叫 Lists。RULES.md 还写的是 groups，需要另外同步。
- Lists 改成“先看、再编辑”（iOS 提醒事项 / 通讯录列表的做法）：Lists 页右上 Edit → 每个列表前面红色减号可删（Close friends 没有，可 Undo），最后一行 + New list，Done 退出。点一个列表先是“查看”：只显示这个列表里的朋友（有空的排前面，点人进个人页），相当于按列表筛选；右上 Edit 才进入编辑：改名、搜索加人、减号移出、Delete list。
- 地图上点局（11/25，Dakota 让先改了试）：点气泡不再先在抽屉里出一行，直接从底部升起这个局的卡片，先到半屏；地图不变暗，平滑移动，让这个局正好在卡片上面那块地图的正中间（离太远就放大到街道这一级，只放大不缩小）。Join 一直贴在卡片底部。往上滑卡片或点顶部小横条，卡片展开到全部。点地图空白处收回，气泡取消选中。抽屉列表里点一个局，也是同样的效果。Join 后直接进 Plan 页（本来就是）。RULES §16 那条 11/24 规则还没改。
- 在家办的局（11/25，Dakota 定 C 方案）：New plan 选地点的弹层，搜索框改成 “Search a place or address”，下面第一行是 Current location。搜索输入以数字开头时，结果最上面多一行 “Address”（不是店）。选中地址（或 Current location）才多一步：门牌（Apt, unit, floor）、Getting in（Text me / Ring the bell / Door’s open / Code）、Parking（Street / Driveway / None nearby），都能跳过，按 “Use this place” 回到那一句话。New plan 底部那行小字变成 “Address shows after they join · Text me when here”。发出去以后这个局算在家办的：标题 “X at Trevor’s”，别人加入前只看到区域，Getting in 和 Parking 写进 Meet at 下面。自己的 Plan 页 Meet at 下面多一个 “Edit how to get in”，改完群聊里留一条 “You updated how to get in”。公共场所不变，什么都不多问。没做单独的 Details / Good to know 区块；费用、带什么写进 Note。RULES.md §9 “到场信息”还没改（这里不碰 RULES.md）。
- 地图搜索能搜地址（11/26，Dakota 确认）：搜索框提示改成 “Places, plans, addresses”。打字时最上面先出提示列表：数字开头出一条 Address；名字对得上的地点（不管在不在视野、在哪一层）；存过的地址。下面才是原来按类别筛的 “N taco plans”。点地址：地图移过去插一个房子图标的点，抽屉里出地址卡，样式跟地点卡一样（标题 · 小字 · Plan here 主按钮 · 两个方块 Directions / Save · Details 里的 Address + Copy）。地址卡上不显示这里有没有局，也没有 Want to go（会泄露谁家在哪）。Save 先起名字（Home / Work / 自己写），只有自己看得到；存好后卡片标题变成名字，Save 变 Saved。存过的地址出现在 New plan 选地点的 Saved 最前面。地址卡上点 Plan here：先出补充卡（门牌 / 进门 / 停车），再进 New plan，做什么默认 “Hang out”。Nearby 没做。
- 地址卡打开时，地图上把这个地址附近的店也标出来（不管在 Plans 层还是 Spots 层），用原来的地点气泡，模拟真实地图底图上的店名；点一个直接换成那家店的地点卡。关掉地址卡就消失。没做 Nearby 列表。（11/26）
- 整条搜索 / 地址 / 附近的店流程跑了一遍并修正（11/26）：
  - 从地址卡点附近的店，卡片左上角变成返回箭头，点了回到地址卡（原来是直接关掉，地址卡丢了）；点地图上那个地址的点也能回去。从这家店再点附近另一家店，返回还是回到地址。直接点地图上的店（不是从地址过去的）还是 ×，跟以前一样。
  - 在店卡上点 Plan here 再关掉 New plan，回到这张店卡，返回箭头还在。
  - 地址卡点 Plan here：后面那句话一开始就显示这个地址（原来补充卡后面先露出 Sonoratown）。
  - Directions 在地址卡上也打开跟店一样的 “Open in Apple Maps / Google Maps / Copy address” 弹层（原来只是一条提示）。
  - 自己在家办的局：Plan 页 Meet at 写 “Your place”，进门那行写 “People text you when they’re here”；距离用地址卡上的距离（原来算成 2.7 mi，地址卡写 1.1 mi）。
  - 取消搜索、换 Plans / Spots、换 tab 时清掉返回记录（原来取消搜索后地图上还留着地址和附近的店）。
- 自己的局在地图上一直是单独一个 pin（11/27，Dakota：不要 “Your plan here tonight” 这种字，自己的局用特殊标记的 pin）：用原来已有的 mine 样式（黑色描边，写 “Your …”）。搜索筛选时也不会被藏掉；不会被合进 “2 plans” 圆块；压在别的 pin 上面。在自家地址发了局，打开这个地址时不再另外画小房子的点，局的 pin 就是标记。Home 抽屉列表里自己的局第二行写 “You’re hosting · 1.1 mi”（原来写自己名字 Trevor）。地址卡本身还是不显示任何局。
- 地图上的合并块（“4 plans” / “3 spots”）从黑底白字改成白底黑字，跟普通 pin 同一套（11/30，Dakota 选 B）；黑色留给“你的局”。Spots 合并块去掉头像后面的 “+N”（会被读成多一个地点，而且掉到了第二行），只放最多两个头像；单个地点 pin 上的 “+7” 保留。

## 2026-11-30 · 视觉规范第一批（STYLE-SPEC.md）
- 分段选择器统一成 Plans 页那种：Plan 页 Details / Chat 的轨道从 `--g2` 改成 `--g1`；Home 时段 1 hr / 2 hr 从圆角 9、#EEEEF0 改成圆角 12、`--g1`，滑块圆角 9，选中 600。
- 卡片圆角统一 16：Home 列表行（20）、地图小预览（18）、地点行 / 选择行 / 提示条等（14）。
- 灰色：`--g1` #F3F3F7 → #F2F2F7，`--g2` #E8E8ED → #E5E5EA；去掉写死的 #E8E8ED、#EEEEF0。
- 红色统一 iOS 系统红 #FF383C（`--red`），替换 #E0262F、#D70015、#FF3B30。
- 字重：17 号的行标题、按钮、导航标题 650 / 700 → 600；sheet 标题和卡片标题 800 → 700；其余 650 一律 600。
- 可见变化：按钮和标题稍微轻一点；chip 字变窄，“What are you doing?” 的 chip 从三行变两行，sheet 变矮；Home 时段选择器变成 Plans 页的样子；红色更亮一点。
- 验证：28 个页面 + 29 个弹层前后截图对比，没有坏掉的布局；测试脚本报的 4 个错误改之前就有（跳转辅助函数的问题）。

## 2026-12-01 · 规范 K2
- 新变量 `--faint` #AEAEB2：不能点的按钮文字、输入框占位字（原来是浏览器默认灰，偏深，像已经填好的内容）、过去的日期。

## 2026-12-01 · 规范 K3：快开始的时间
- 地图 pin 上快开始的计划（开始前 30 分钟到开始后 15 分钟），时间从蓝字 “7:00 PM” 改成小胶囊 “in 20 min” / “Now”。
- 浅紫底 #DCD9FA、深紫字 #3E34BD、600；选中的 pin 上用实心主色白字。去掉 iOS 蓝 #007AFF / #64A8FF。
- 选项预览页（实心紫 / 中间 / 浅紫底 + 现在的蓝字、黑色粗字）单独放在 artifact “Starting Soon Options”，原型里没有选项开关。

## 2026-12-01 · 选中的 pin：主果子跳出来
- 选中的 pin 不再变黑底：保持白底、阴影加深；左边的方块小人往下压一下、跳起来，在空中换成主果子（run-*.png），脚从身体下面长出来，落地压扁、回弹，地上出现影子。约 0.6s。
- 取消选中 / 换到别的 pin：脚收回、缩回方块，方块小人落回 pin，pin 收窄。约 0.25s。只在“新选中”时跳一次，重新渲染不会重播。系统开了减少动态效果时直接切换。
- 修了一个老问题：卡片开着时点地图上别的 pin，以前会先关卡片；现在直接换到那个 pin。
- 预览页（主色底 / 果子跳出来 / 落点 / 路线）单独放在 artifact “Selected Pin Ideas”。
- 选中的 pin 底色换成主人果子的浅色（草莓粉、蓝莓紫、黑莓灰紫…，`HTP`），和下面卡片顶部同一个色相，深一档；切换时有 0.25s 渐变。
- 去掉果子脚下的影子（图本身也带一块灰影子，叠起来像 bug）：新做了 `assets/runp-*.png`，是 run 图去掉底部影子、裁掉空白的版本，只给 pin 用。
- 果子放进固定的 54×56 格子、底部对齐：金果子带翅膀比较宽，会自动缩小，不再伸到文字上。
- 选中的 pin 底色改成统一的主色浅底 `--accent-soft`（不再按主人果子换颜色）；选中 pin 上的“快开始”胶囊改成实心主色白字，免得和底色混在一起。

## 2026-12-01 · 规范 F5：15 号字
- 15 号只留给小按钮、chip、分段选择器（iOS 也有这一档）。正文和说明文字从 15 改成 16：设置行右边的值、个人页简介、计划时间行、聊天气泡、Lists 行、Free till、提示卡标题等。
- 验证：28 页 + 29 弹层前后截图对比，只有字大 1 号，没有折行或挤坏。

## 2026-12-01 · 规范 R1：弹层顶部圆角 32 → 24
- 所有 sheet、Home 抽屉、底部弹窗顶部圆角改成 24。

## 2026-12-01 · 规范 R2：输入框圆角 14 → 12
- 名字输入框、Note 框统一 12，和分段选择器一样。聊天输入条不变（胶囊）。
- Plan 卡里的地点行（套在白卡里的灰块）圆角 16 → 12；里面的 Directions 按钮和提示条按钮改成胶囊。

## 2026-12-01 · 规范 S1：列表行内边距
- Home 计划列表行上下 14 → 12；Lists 行、Note 框、选择行左右 14 → 16。装内容的卡片保持四周 16。
- Figma 同步：radius 变量写明用途（sheet 24 / card 16 / control 12）；文字样式 HB/Big 改 26、新增 HB/Control 15；新组件 Soon pill、Text field、List row。

## 2026-12-01 · 规范 S2 / S3
- S2：设置、个人页的行最小高度保持 52，不改。
- S3：48 处 gap 6 改成 8（按钮、pin、chip 里图标和文字的间距，标签之间）。键盘按键不动。前后截图对比，只是略宽一点，没有折行。

## 2026-12-01 · 规范 B5：tab 选中
- 选中的 tab 从主色浅底改成半透明灰底，图标和字保持主色（Gentler / iOS 26 的做法）。

## 2026-12-01 · 规范 A1：头像 5 档
- 头像尺寸从 12 种收成 22 / 32 / 44 / 56 / 96：`fc()` 里加 `avSnap`，传进来的尺寸吸附到最近一档（18、20、26 → 22；28、30、36 → 32；40 → 44）。前后截图对比，没有挤坏的地方。

## 2026-12-01 · 规范 B1–B3：控件高度
- 小按钮统一 40（原来 36 / 40 混着）；页面顶部的圆形图标按钮（返回、⋯、设置）40 → 44，跟地图顶部一致；chip 34 / 33 → 36。

## 2026-12-01 · Spots 聚合点：地点图标在前
- Spots 图层的聚合点改成方案 B：前面叠最多 3 个地点类型图标（白色方块），后面“N spots”，想去的朋友头像变成右上角的小角标。Plans 图层的聚合点不变（人在前）。

## 2026-12-01 · 启动页 C2
- 启动页换成方案 C2：品牌紫的手写字（Figma W02，`assets/wordmark.png`）果冻一样弹出来，蓝莓从上面掉到 h 顶上，把整个字压得一弹一弹，收腿、眨眼。原来的五颗果子聚成一串 + “Hourberry” 字去掉，“Got an hour? Make it ours!” 保留。停留时间 2.0s → 2.8s。减少动态效果时直接静止显示。

## 2026-12-01 · 地点流程搬进原型（替换补充信息卡）
- 去掉选地址后弹出的“Apt / Getting in / Parking”补充卡：在 Make plan 里选地址直接用。
- Make plan 里点地址 / pin：弹出菜单——直接用地址 / My place / A friend’s place（选 Lena、Jess、Kai）/ Name it…（pin 还能选 7 个图标）/ Change place…。标题跟着变（“Hang out at Trevor’s / Lena’s / the rooftop”）。
- 底部开关“Only people who join see the address / spot”：地址默认开，pin 默认关；下面写加入前朋友看到什么。
- 长按地图空白处放一个 Dropped pin，卡片有 Plan here / Directions / Save，详情写“Where: Near …”。
- Plan 页 Meet at：主人看到“+ Add arrival note / Edit arrival note”；到达说明 sheet 有快捷词、Home 的话可以勾“Use for every plan at Home”；保存后聊天里一条系统消息。
- 有人第一次加入时聊天里出现一次提醒卡“Tell people how to find you?”（加了说明后自动消失；不算未读）。
- 第一次在 My place 发 plan，2.7 秒后 toast 问“Save … as Home?”。toast 的按钮文字可以自定义（原来只有 Undo）。
- RULES.md 第 8、12 节同步。
- 测试：三个场景（My place + 到达说明 + 存 Home / 朋友家 / 长按 pin + 起名 + 图标 + 编辑回填）全部走通，无报错。

## 2026-12-01 · 样式大整理
- 两个 `<style>`（底稿 + 11/10 Gentler 层 + v3 + 11/16 地图层 + hifi 层）合成一个，顺序不变。
- 最上面是唯一的 `:root` token 块（23 个变量，值跟 STYLE-SPEC.md / Figma 一致），后面一段“组件索引”注释写每个组件对应哪些选择器。
- 删掉 211 条整条没用的规则、222 个没用的选择器（class 在 HTML / JS 里一次都没出现）；合并 51 条重复定义的规则，去掉 303 条被后面覆盖、永远不生效的声明。CSS 118KB → 96KB。
- 写死的颜色里，跟 token 完全相同的换成 `var(--…)`（#1c1c1e、#4a3fd8、#e5e5ea、#d1d1d6、#aeaeb2 等）。
- 验证：28 页 + 29 弹层前后截图逐像素对比，只有动画相位和抗锯齿的个位数像素差，看起来没有变化；地点流程、选中 pin（五种果子）、启动页、长按放 pin 都重新跑过，无报错。
- 以后改样式直接改 index.html 里这一个 `<style>`，scratchpad 里的 hifi.css / inject.py 不再用。
- 还没做完的：CSS 里还有 19 种字号、28 种圆角、229 处写死的颜色（地图插画、角标、果子配色、各种小标签）。规范定的值已经覆盖在主要组件上，这些剩下的要一个个判断，改了会有可见变化，所以没有自动替换；Expo 里按组件重写时直接用 tokens。

## 2026-12-01 · 启动页文案
- 启动页下面那行从 “Got an hour? Make it ours!” 改成 “Free time is sweeter together.”（Dakota：开屏文案必须是这句）。RULES.md 第 12 节同步。
- Figma Plan pin：底部小尖角原来是转了 45° 的方块，没对准中间，看起来像凹进去的缺口；换成居中的小三角，颜色跟 pin 一样。
- 撤回启动页 C2：Dakota 还没看过 C2 就被我放进原型了。Loading 换回原来五颗果子聚成一串的动画，停留 2.0s；只保留新文案 “Free time is sweeter together.”。C2 等她在预览页选完再说。


## 2026-12-01 · 提交
- 11/30–12/1 以上所有改动提交为 2bbe2ee，推到 main。

## 2026-12-01 · 按实测值对规范（Dakota 量了 29 页）
- 字号：10→11；14→15（控件）/13（灰色小字）；20→22；数字 20/24→26；卡片标题 24→22 Bold；Plan 页标题 28→26；Discover 标题 32→30；正文里的 15→16；非大写 12→13。11 和地图标签 12 写进规范当例外。
- 字重：500 全部去掉（没选中的分段 400，pin 时间行 600，其他 400）。
- 间距：小按钮 / chip / 分段左右 16；.meet、.icard、卡片 16；输入框左右 16；标题和小字之间 4；gap 10→8、5/6→8、2/3→4。
- 颜色：#8E8E93→--mute，#C7C7CC→--faint，#000/#555/#3A3A3C→--ink/--mute。
- 圆角：地图地点名、兴趣标签等小标签→胶囊；地点图标 10→12；换装格子 14→16；浮层 26→24；勾选框→圆。
- 分隔线：新 token `--sep`，只留在分组列表里（设置、人名行、地点 Details 行），Hours 下面那条去掉。
- 检查：28 个页面 + 37 个弹层 / 子页面 前后截图对比；地点流程、5 种果子 pin 测试通过，无报错。
- 提交：63e0235

## 2026-12-01 · 页面骨架规则（Expo 那边量出来不统一）
- 改之前的两个版本存在 `hifi/versions/`：`2026-12-01a-before-spec-audit.html`（8 条实测修正之前）、`2026-12-01b-spec-audit.html`（8 条修正之后、骨架之前）。
- 新规则写进 STYLE-SPEC「页面骨架」，原型按它改：
  - 头部：Plans / Chats / People 统一成 52–100 一行，标题都用圆体 30/800（原来 People、Chats 不是圆体），右边按钮在行里垂直居中。内容统一从 y=108 开始（原来 104 / 108 混着）。
  - 分组标签：上面 24、下面 8（原来 4 / 18 / 22 / 32，下面 8 / 10 / 12），去掉了 13 处写死在模板里的标签边距。
  - 标题区（标题、说明、搜索框、分段）→ 第一块 16；块和块同组 8、不同组 24；去掉 30 处写死的分组列表边距。
  - 列表行：Home 抽屉的头像 40 → 44；无底色行标题 16 / 15 → 17/600（People、Chats、Spots、搜索结果、Plans 列表）。两种行高都是 68。
  - Sheet：标题 → 第一块 16，最后一块 → 主按钮 24，两个按钮之间 8，筛选的选项行之间 6 → 8。“How long are you free?” 里 Free till 那行和 Visible to 之间 0 → 24。
  - Home 抽屉：Discover 行 → chip 行 12，chip 行 → Tonight 24（原来看着是 20 / 42，因为 chip 行带了隐藏的内边距），Tonight → 第一行 12。
  - 空状态的一句话（“Nothing else coming up.” 等）去掉写死的上下内边距，统一在上一块下面 8。
- 检查：28 个页面 + 37 个弹层 / 子页面重新量了一遍，除了聊天消息、时间滚轮、地点卡片，所有块间距都只剩 0 / 4 / 8 / 12 / 16 / 24；地点流程和 5 种果子 pin 测试通过，无报错。
- 提交：c933237

## 2026-12-01 · 选中状态统一成浅主色（方案 B）
- 原来还是黑色的：注册进度条、Show plans / How far 的选项行（黑描边 + 黑勾）、兴趣格、Appearance 单选点、翻页点、私聊发送按钮 → 按规则改成主色。
- 原来混着两种选中（筛选 chip 浅紫、时间 chip / 日历 / 分段 chip / 地点图标实心紫）→ 都改成浅紫底 + 紫字；换装里 “Your berry” 选中格从灰改成浅紫。
- 选项行去掉描边，用灰底，选中变浅紫。
- 检查：所有页面和弹层重新抓了计算后的颜色，黑底只剩二维码、头像字母、toast、引导提示。
- 删掉了废弃的 “Your berry” 弹层（最早的字母头像形状选择器，原型里已经没有入口）和它的样式、动作。
- 提交：02d4d14

## 2026-12-01 · 按 Expo 那边量出的差异，把原型对齐规则
- chip 左右 12 → 16，34 / 32 高的都改成 36，13/700 的 chip 改成 15/600；兴趣 chip 选中和 “More” 去掉描边。
- 地图 Plans / Spots 44 → 40（轨道 3，每段 34）。
- Discover 头部一行 44 → 48，标题区到卡片 14 → 16，小字 15 → 13。
- Make a plan 的 “Surprise me”：36 高 13/700 的 chip → 40 高 15/600 的小按钮；搜索的 Cancel 改成文字按钮。
- 弹出菜单：16/600 → 16/400，勾从黑色改成主色，内边距 6 → 8。
- 顺带查出来的：行标题 16/600、16/700、15/700 → 17/600；Plan 按钮 16 → 17；邀请里的按钮 36 → 40；“Plan here” 50 → 52；Back 32 → 40；地图选中的地点图标从黑色改成浅紫；地图聚合数字 800 → 600。
- 检查：所有页面和弹层重新抓了计算后的样式，跑了字号字重、按钮高度、chip 高度和内边距的规则检查，只剩规范里写明的例外。
- 加了“小号 chip”一档（32 高、左右 12、13/600）：换装页的分类 tab、Best time 的星期和时段改回小号，因为改成 36 以后一行放不下（Extras、Sun 被挤出去）。

## 2026-12-01 · “Best time to catch me” 简化（Dakota 选 C + B+）
- 有计划数据：先显示系统猜的结果和依据，Looks right / Change 两个按钮。
- 没数据或点 Change：分段 Weekdays / Weekends / Pick days（选 Pick days 才出现星期）+ 时段多选（Mornings、Lunch、Afternoons、Evenings、Late），只有一组，去掉了 “Add another time”。
- 徽章显示成一句话，比如 “Weekday evenings”、“Tue, Thu · evenings, late”。
- sheet 里的 chip 改成灰底（原来是地图用的白底带阴影，在白色弹层上看不出边）。
- 规则写进 RULES.md §14。选项页保留在单独的预览里（现在 / A / B / C / B+）。
- Chats 页 PLANS 空状态文案：“When you join a plan, its group chat shows up here.” → “No plan chats yet.”（原来折成两行，Dakota 选的短句）。

## 2026-12-01 · Expo 对完后剩下的 5 处
- Make a plan：“Surprise me” 从 148 宽的小按钮改成 44 圆形骰子按钮，“New plan” 不再被挡。
- People 的 Lists 行 44 → 52 高。
- 地图 Plans / Spots 没选中 600 → 400。
- Discover：“Today’s picks” 和大标题之间 0 → 4。
- 地图 “有空” 一列：离右边 14 → 16，头像 40 → 44，叠 10 → 12，内边距和间隔改到 4 / 8。弹出菜单阴影和 Free now 面板统一成 shadow.popover；地图分段滑块阴影统一成 shadow.thumb。
- 规范补了 scrim / veil / popover / shadow.popover 和这一列的尺寸，tokens.ts 同步。
- 文案：“…can take a seat.” → “…can join.”；“Your friends take a seat right away.” → “Your friends join right away.”（统一用 Join，Dakota 同意）。
- 提交：2925125

## 2026-12-01 · tokens.ts 放进仓库
- 原来只在交接包里的 tokens.ts 放到 `hifi/tokens.ts`，和 STYLE-SPEC.md 放在一起。以后 Expo 只要拉 GitHub 的 hifi/ 就能拿到原型、规范和 tokens。

## 2026-12-01 · 修 Best time 的 bug + 节日套装
- 修 bug：Best time 的数据原来存在 `S.bt`，和换装编辑器的草稿同名，先设 Best time 再打开换装会互相覆盖，改成 `S.btm`（这个 bug 在 2925125 里已经推上去了）。
- 节日套装：队友 berry flow 文件里的套装素材（帽子 + 手上拿的东西，5 种果子各自调好位置）抽成 `hifi/berry-sets.js`，和 `berry-parts.js` 同一个 1024 坐标。
- 换装编辑器加 “Sets” tab（在 Extras 后面）。穿套装时 Color / Top / Extras 变灰，点了提示 “Take off the set to change this”；眼睛、嘴巴、背景还能换。
- 现在有：Thanksgiving（免费，人人都有）、Christmas、Valentine’s Day、Lunar New Year、Halloween。不做 Fourth of July。
- 状态（Dakota 一步步定的）：拿到的排最前；没拿到的保留原图，右上角小锁 + 日期（浅紫标签）；节日过了、当天没参加的照样显示，小锁 + 灰色 “Missed”，排在最后（像游戏里的限定活动，拿不到了）。不用整格变灰。
- 解释放在试穿的时候：点没拿到的套装就穿上，同时从预览底部弹出一个小提示（玻璃底）；保存时再确认一次，按钮 Save without it / Keep editing。原型里留了 “Demo: I joined one” 演示拿到以后的样子。
- 换装格子：图和下面的字之间 4 → 8，字不换行、太长省略；“Valentine’s Day” 在格子里显示 “Valentine’s”。
- 提示文案砍成一行，不写年份：还没到的 “Lunar New Year · Join a plan on Feb 17”，过了的 “Halloween · Missed”。保存确认弹窗同步：标题只写节日名（过了的加 “· Missed”），正文一句。
- 穿套装时 Color 不再锁（原来照搬队友文件强制默认色）：颜色和 Premium 皮肤都能配套装；RULES §14 同步。
- 不再锁 Top / Extras 标签（去掉灰色标签和 “Take off the set…” 提示）：穿套装自动脱下原来的 Top / Extras，选回 No set 还原；穿着套装再选 Top / Extras，套装自动脱下。
- 新增 `hifi/EDGE-CASES.md`：原型没画的边界情况，每条写怎么显示和文案（12/2 推上去，标了已定 / 原型已做 / 待确认）。
- 人数改成直接打字（12/2 Dakota 选 B）：点 Make a plan 句子里的数字就能输入，默认 4，2–199，最少 = 你 + 邀请的人，打少了自动改回并 toast。加减抽屉的上限也从 12 改成 199。
- 满了的 plan 从别人的地图、列表、Discover、搜索里消失（新 `gone()`）；只有已加入、自己发的、被邀请的、已在 waitlist 的人看得到。被邀请的人点 Join waitlist 后按钮变灰色 "On the waitlist"。RULES §4 同步。
- 穿套装时预览里的果子整体下移、缩到 0.74（有过渡），帽子不再压到 Big / On map 开关，脚也不被底部小提示挡住；5 种果子都看过。

## 2026-12-02 · 地图 pin 改成 D3
- 改之前的版本存在 `hifi/versions/2026-12-02a-before-pin-d3.html`。
- 地图上的 plan pin 从“一个白胶囊（头像 + 两行字）”改成 D3：方块头像 30（果子 22 + 内边距 4，圆角 12，带小尖角）+ 旁边标题框（高 30，左右 8，圆角 12，12/700 一行），两块间距 4。
- 平时只显示标题；快开始的在标题后加 “in 20 min” 胶囊；时间 · 人数只在选中时作为第二行出现（11/600）。
- 缩小地图时只剩方块。你加入的 plan 方块外加 2px 黑框；不合适 / 过去的 60% 透明。
- 选中：两块变 40 高，主色浅底 `--accent-soft` + 深阴影，小人跳出动效沿用 12/1。
- Spots 图层也改成 D3（12/2 Dakota 指出漏了）：图标方块 30（图标 16，圆角 12，带小尖角）+ 地点名框（高 30，左右 8，圆角 12，12/700），间距 4；想去的朋友还是方块右上角小角标；选中两块 40 高、主色浅底，第二行写类型 · 谁想去。
- 对照 D3 说明（hourberry-map-markers-D3.md）补齐：
  - 聚合点（Plans / Spots 一样）改成叠起来的白方块：后面两块偏移 (6,−6)、(3,−3)，最前面放第一个的果子 / 图标，右上角白色小圆写数字（11/700）。原来的 “4 plans” / “3 spots” 胶囊去掉。
  - Spots 方块右上角不再挂朋友角标；选中后第二行写想去的朋友（两颗小果子 16 + “Kai, Lena +6 want to go”），没人想去写类型。
  - 你加入的 plan：方块外一圈主色（原来是黑色）。
  - 时间不合适 / 过去的：方块 60% 透明，标题变 `--faint`（原来整块变淡）。
  - Spots 筛选 chip 前面加 16 的图标：Friends want to go（两个人）、Saved（书签）、Top picks（四角闪光，不用星星）、Food / Coffee / Outdoors（和地图同一套类别图标）。
- 和 D3 说明故意不一样的地方（按我们的 STYLE-SPEC）：圆角 12（说明是 9 / 10）、标题 12/700（说明 12.5）、左右内边距 8（说明 9）、选中 40 高 + 主色浅底 + 小人跳出（说明是 36 高、变黑）、方块里果子 22（头像档，说明 24 / 28）。
- STYLE-SPEC「地图 pin 的样子」、RULES §14 同步。

## 2026-12-02 · 插画换成 Figma 矢量
- 从 Figma design-system 文件「final screens → Illustrations · final」导出 7 张矢量 SVG，放在 `hifi/assets/`：il-looking（地图没 plan）、il-nothing（Plans 空）、il-find（找通讯录里的朋友）、il-hold（晃手机加人）、il-newfriend（加到新朋友）、il-notripe（未满 18）、il-recap（Rooftop recap）。原来同名的 PNG 留着没删。
- 原型里这 7 处都改用 SVG（放大不糊），其他插画（st-*、run-*）还是 PNG。
- 地图抽屉“附近没有 plan”（老用户）原来是一张没插画的灰卡，改成和新用户一样的插画空状态（il-looking），文案不变。
- 自检：7 张在原型里都能显示（地图空、Plans 空、Hold phones、Found Priya、Contacts、Under 18、Recap），没有 404。

## 2026-12-02 · 被取消 / 被移出的弹窗 + 进行中
- 改之前的版本存在 `hifi/versions/2026-12-02b-before-called-off-live.html`。
- 被房主取消：参加的人正开着 plan 页时弹窗（用原型现有的弹窗样式，灰色遮罩）："Jess called off Tacos at Leo’s"，下面灰字是房主写的话（加引号，不再重复名字；没写不放），按钮 OK。点 OK 回到 Plans，这一行半透明，副标题 "Jess called it off"，点它再看一次弹窗。
- 被房主移出：同一种弹窗 "You’re no longer in Tacos at Leo’s" / "It’s off your plans now." + OK，点了回到 Plans，这一行消失。
- 进行中（今天、已开始、没结束）：
  - 卡片头图：房主一个人跑 → 在场的人站一排（最多 4 颗，带脚的果子），"Happening now"，下面 "Noor, Jess + 6 are in"。
  - 按钮 Join → "Join now"。
  - 地图 pin 的快开始胶囊一直显示到结束，开始后写 "Now"。
  - Home 列表右边的时间换成主色 "Now"。
- 测试入口：`jump('calledoff')`、`jump('removed')`、`jump('live')`。
- RULES §14、STYLE-SPEC「快开始的时间」同步。

## 2026-12-02 · 房主页 B：Manage 标签（整套流程能点）
- 改之前的版本存在 `hifi/versions/2026-12-02c-before-host-manage.html`。
- 房主的 plan 页分段：Details / Chat / Manage（只有房主有 Manage；有人等 Let in 时标签上红色数字）。
- Details 和参加的人看到的一样：去掉了房主才有的 “Close friends can see it · 2 seats open”、Wants to join、“Tap someone above to remove them”。
- Manage：时间 / 地点 / 人数 / 谁能看到（点进编辑）→ Wants to join（Let in、×；满了变灰 Full）→ Invited → Waitlist（只在满了时出现，写 “You invited · waiting since 7:02”，下面一句 “When a seat opens, they all get a ping. First to join gets it.”）→ Who’s in（你 · host 在最上；别人右边 × → 原来的 “Remove Noor?” 弹窗）→ Left（只有你看得到）→ Stop new people joining / Who can join → Call it off。
- 移出一个人后如果有排队的人：toast “Noor removed · Theo and Bea got a ping”。
- ⋯ 菜单里房主的 Edit plan / Stop / Who can join / Call it off 都搬进 Manage，只留一行 “Manage plan”。
- 修了一个 bug：发出 plan 后模拟 “Jess joined” 的计时器会重复加人。
- 测试入口：`jump('host')`（房主页，带演示数据）、`jump('manage')`（直接到 Manage）。
- RULES §14 同步。


## 2026-12-02 · Edge cases 定稿：抢座、Discover 最后一张、时间重叠、删号 / 拉黑
- 只改规则文档和预览页，原型还没动。
- 抢最后一个座位：标题 “The last seat was taken”；被邀请的人 “We’ll ping you if a seat opens.”，没被邀请的 “More going on tonight.”。插画是震惊的 raspberry，新文件 `assets/il-missed.svg`（从 Figma visual branding 导出）。
- Discover 最后一张：插画用 st-dnd（和 nofriends 同一张）。
- 时间重叠：去掉弹窗，改成时间那行下面一行 “Overlaps with Climbing 7–9 PM”，点 Join 直接加入。
- 删号和拉黑显示一样：灰色果子 + “Hourberry user”，旧聊天留着不能回，plan 邀请变成 “Plan no longer available”。
- RULES §3：Block 后对方不会察觉（不显示发送失败）；不是好友不能发私信（Requested 也不行）。
- EDGE-CASES 第 4 条：房主页重新考虑（C：点哪改哪）。
- Discover 最后一张文案改成 “That’s all for today” / “New plans tomorrow.”（RULES §4、EDGE-CASES 第 22 条同步）。
- STYLE-SPEC 新增「卡片高度」：Discover 卡一样高、撑满、最高 560、内容居中；其他卡跟内容走；不写死高度。
- Discover 去掉结束卡：不够 3 张时圆点下面一行灰字 “That’s all for today · New plans tomorrow.”；0 张才放整张空卡（RULES §4、EDGE-CASES 第 22 条）。

## 2026-12-02 · 黄色提醒块
- 改之前的版本存在 `hifi/versions/2026-12-02d-before-warn-yellow.html`。
- 新 token：`--warn-bg` #FFF7E0、`--warn` #B26A00。
- 卡片上原来粗体的 “Overlaps Tacos” / “Runs past 9:00 PM” 改成黄色块（圆角 12、内边距 12、左边图标：重叠用日历，超时用时钟）。
- Make a plan 里 “Runs past 9:00 PM, when you said you’re free till.” 缩成 “Runs past 9:00 PM”，同样的黄色块（两处）。
- STYLE-SPEC 颜色加黄色；EDGE-CASES 第 26 条同步。

## 2026-12-02 · 房主页 C、Chat 置顶、快开始人员状态、列表编辑
- 改之前的版本存在 `hifi/versions/2026-12-02e-before-host-c.html`。
- 房主页（C）：去掉 Details / Chat / Manage 分段。顶上 Chat 一行；总览卡（果子 + 人数胶囊点开人员抽屉 + “+ Invite”，标题 / 时间 / 地点 / 谁能看到点哪改哪）；Wants to join（还剩几个位置、最多 3 个 + See all）；Plan settings；Call it off。
- 改时间用滚轮（日期 + 时 + 分 + AM/PM），改地点直接搜索；按钮写 “Save · 3 people get a ping”。
- 人员抽屉：人数 Change、Invite people、Wants to join、Invited、Waitlist、Who’s in。Left 不再列出，改成给房主的通知 “Kai can’t make it anymore”。
- 参加的人的 plan 页也去掉分段，加入后 Chat 一行在顶上；底部的 Chat 行删掉。
- 快开始：“On the way” 地图换成人员状态列表（Here / 8 min away · may be late / Not sharing）；地图和 Share my location 搬到群聊顶上的卡片里。
- 群聊里 “You started this plan” 重复两次，修了。
- Directions 按钮改成白底次要按钮（plan 页、房主页、群聊）。
- 列表：选谁能看的地方只选（圆圈在左），加 “Manage lists”；新建和编辑共用一个界面（名字当标题、搜索、点圆圈加减、Start from a plan）；Close friends 不能删不能改名；Lists 页去掉 Edit。
- RULES §14、EDGE-CASES 第 4 条同步。
- 修：Directions 白底按钮上的字也是白色，看不见；字改回黑色。
- Chat 入口改成右下角浮动按钮（紫色 “Chat” + 未读数），去掉顶上的 Chat 行；plan 页底部留出 104px 不被挡。只有加入的人和房主有。改之前的版本存在 `hifi/versions/2026-12-02f-before-chat-first.html`。
- Invite 不再是单独的按钮：去掉总览卡上的 “+ Invite”。人员抽屉最上面一节 “Invite”：Share invite link、按亲近程度前 3 个朋友（白底 Invite，点了变灰 “Invited”，这次打开不挪位置）、“See all friends · n” 展开全部 + 搜索。人满时标题写 “they’ll join the waitlist”。改之前的版本 `hifi/versions/2026-12-02g-before-invite-section.html`。
- Invite 又改了一版（照 WhatsApp 群信息）：人员抽屉顶上只有两行 “Add people” / “Share invite link”。Add people 打开选人抽屉：搜索、圆圈多选、底部 “Invite 2”，已邀请的人变灰写 “Invited”，左上返回人员抽屉。上一版存在 `hifi/versions/2026-12-02h-before-invite-picker.html`。
- 房主页人数胶囊旁边加一个白色圆形 “+”，点了直接打开 Add people（人员抽屉里的入口不变）。
- 地图：你加入的局的方块边框从黑色改成主色（STYLE-SPEC 本来就写主色，原型写错了）。

## 2026-12-02 · Chats（照另一个对话的 chat 交接包）
- 改之前的版本存在 `hifi/versions/2026-12-02i-before-chat-handoff.html`。RULES 新加 §16 Chats 列表、§17 聊天里面、§18 局的类别。
- 新素材：`assets/cat/`（8 个局类别插图）、`assets/stk/`（贴纸，5 果子 × 12）。
- Chats：顶部搜索 + All / Plans / Friends 筛选（有未读的筛选右上角小圆点）；All 按最新消息排，发消息这一行跳到最上面；Plans 按局的日子分组，右边写开始时间；Friends 只有私聊。列表时间：今天几点 / Yesterday / 星期几 / 日期。
- 局头像：类别插图放在浅灰圆角方块里（类别按局名、地点自动归：Eat / Coffee / Drinks / Outdoors / Active / Fun / Home / Anywhere）；私聊用对方果子。
- 搜索：结果分 Chats 和 Messages，命中的字高亮，点 Messages 里的结果跳到那条并高亮。
- 私聊：大卡片（果子、名字、● Free till…、You met at…、View profile），往下滑大卡片滑出后顶栏才淡入小头像 + 名字 + 状态；顶栏右边日历加号（Make a plan）和 ⋯；消息不放头像；输入框上方的“有空”条去掉，改成聊天里一行 “● Sam is free till 9:30 PM · Make a plan”。
- 输入框：+ ／输入框（里面右边贴纸按钮）／麦克风，有字时变发送。+ 面板：Photos、Camera、Location，私聊多 Make a plan；+ 打开时转成 ×。贴纸面板 12 个（用你的果子），贴纸按钮变键盘图标。面板高 276。
- 语音：按住麦克风录，左滑取消，松手发送；播放时波形跟着走。
- 局群聊：对方消息 28px 果子头像（连发只在最后一条旁边），名字在第一条上面；快捷回复只在今晚的局出现，点了变成状态行（“You’re on the way · 6:40 PM”，迟到是橙点）。
- 已读：局里 “Seen by Jess, Sam”，3 人以上 “Seen by everyone”；私聊 “Seen”。
- Can’t make it：弹窗改成 “Can’t make it?” / “Only Jess will know. Your seat opens up for someone else.” / 红色 Give my seat back / Keep my seat；在聊天里选了以后留一行只有你看得到的 “You gave your seat back · only Jess knows”。
- 地图不变。
- Chats 照 STYLE-SPEC 过了一遍（改之前 `versions/2026-12-02j-before-chat-spec-pass.html`）：筛选 chip 改成 36 高 / 15/600 / 选中浅紫底紫字（不用黑）；未读数和小圆点改红色、11/700；列表行头像 44、标题 17/600、第二行 13、上下 12、最小高 68；Plans 分组日子改成时段标题 22/700；搜索分组标签 12/600 大写；Cancel 17/600；聊天正文 16、发言人名字 11/600；迟到点用 `--warn`；灰色都换成 token（faint / mute / g1）；面板底色用 `--g1`；“Make a plan” 小按钮 32 高胶囊；已读 13 常规；私聊大头像 56、顶栏小头像 22（头像只用 5 档）。

## 2026-12-02 · 行高（Design System v2）
- 定了行高（选项 A，跟 iOS 一样）：30/36 26/32 22/28 17/22 16/21 15/20 13/18 12/16 11/13。写进 STYLE-SPEC「字」和 tokens.ts（每档加 lineHeight）。
- 原型：加 `--lh` 公式，`.phone *` 按各自字号算行高；删掉 23 处零散的 1.1 / 1.2 / 1.35 / 1.4 / 30px 等写法，只留控件里写死的单行行高。对比了地图、Plans、Chats、私聊、房主页、Plan 页、群聊、弹窗、People 九屏，没有错位。
- Figma：HB 文字样式全部设了行高；HB/Large title 改成 SF Pro Rounded Heavy。design-system 文件新页「HB · Design System」：英文 v2（基础、组件、标注过的布局规则、插画），中文 v1 留档。新组件 Button / Chip / Tag / Icon button / Badge / Warning / Option row；新变量 color/warn-bg、color/warn。
- 版本：versions/2026-12-02k-before-line-height.html。

## 2026-12-02 · 类别插图用到所有表示“局的类型”的地方
- 个人页 Hosting 行：左边旧的线条小图标换成类别插图（白色圆角方块，44）；行圆角 20 → 16，内边距 12/16，最小高 68（按规范）。
- Make a plan 的 “Let’s do Tacos”：图标换成类别插图，跟后面几个胶囊一样放在 30 的白圆里；输入别的活动会按关键词自动换类别（`catOfText`，跟 Chats 用同一套分类）。
- RULES §18 更新用在哪。版本：versions/2026-12-02l-before-cat-icons-everywhere.html。

## 2026-12-02 · Chats 照交接包补齐（之前漏了的）
- 聊天记录换成交接包里的：Tacos、Karaoke、Morning hike 群聊，Sam、Lena、Kai 私聊（Kai 新加），带时间分隔（Friday 11:40 PM）、系统行、语音、贴纸、Lena 发来的 Ramen at Nagi 邀请卡。
- 新：长按消息出表情条 + Reply / Copy / Report（自己的 Unsend）；双击点红心；表情挂在泡泡角上；回复条和泡泡里的引用。
- 局群聊顶部：去掉地图和 Share my location，换成一条时间条（时间 · 地点 · leave by + Directions），跟交接包一样。RULES §14、§17 已改。
- 修：对方的泡泡被挤窄（“you climb?” 折成两行），原因是消息组没撑满宽度。
- 跟交接包不一样、按 STYLE-SPEC 保留的：选中的筛选 chip 用浅主色（交接包是黑底）；未读数用红（交接包是紫）；Directions 用白色次按钮（交接包是紫）；群聊头像 32（交接包 28）。
- 版本：versions/2026-12-02m-before-chat-handoff-full.html。

## 2026-12-02 · 示范数据：默认已加入 Karaoke 和 Morning hike
- Chats 的 Plans 筛选默认有内容（Today · Karaoke，Saturday · Morning hike）；Tacos 留着演示 Join，加入后也会出现。
- 修：Chats 的 Plans 分组和 Plans 页的日期对不上（一个写 Saturday，一个写 Thu, Nov 12）。两边都按真正的日期（offOf）分组。
- 修：Home 抽屉 “You’re going” 里每行标题后面的黑色 “You’re in” 标签被挤掉一半，而且跟分组标题重复，删掉。


## 2026-12-02 · 提交
- 以上 12/2 下午的改动提交为 405ef95；给 Expo 的交接写在 hifi/HANDOFF-2026-12-02.md。

## 2026-12-02 · 地图搜索：打字时面板拉满
- Dakota 在手机上发现：键盘弹出来后，半屏的结果面板整个被挡住。改成 Apple / Google Maps 的做法：点搜索框面板拉满，结果贴在搜索框下面；滑动结果收键盘；回车收键盘并回到半屏看地图；点结果回到半屏显示卡片。
- 地址行只在 “数字 + 空格 + 街名” 时出现（原来打 “950” 就冒出一个假地址）。Make a plan 里找地点也一样。
- RULES 地图部分（“地址和落点”下面）加了这一条。版本：versions/2026-12-02n-before-search-full.html。

- 地图搜索这批提交为 4795792。
