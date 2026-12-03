# Hourberry · 产品规则

所有屏幕都照这份做。✅ = 原型里已经是这样；⬜ = 还没做；❓ = 还没定。
改规则要先和 Dakota 确认，再改这份文件，最后改原型。

## 1. 结构
- ✅ 主角是 plan：卡片、地图 pin、列表都是 plan。人只出现在 plan 上（谁 host、谁在）。
- ✅ 地图上只有 plan，不显示人的实时位置。有空的人只在地图右边那一列果子里看。
- ✅ 导航：Map、Plans、Chats、People 四个 tab；Account 在头像后面。
- ✅ 只能用 app 加入。网页链接是用来下载 app 的。

## 2. 有空：拆成两件事
- ✅ 找局和"告诉朋友我有空"分开，不再是同一个按钮。
- ✅ 找局 = Home 主按钮 "Discover"（见 §9a）。先选有多少时间（How long do you have?），然后看推荐。私下看，不会让任何人知道。
- ✅ 告诉朋友我有空 = 地图右边竖着的一列（G 方案，11/10 定）：最上面是你的果子带 "+"，下面叠 3 个有空朋友的果子，再下面 "+N"。
  - 点朋友那叠 → 展开成列表 "N free now"：每行 果子 · 名字 · till 9；第一行是你：右边黑色小按钮 "I’m free too"，开了之后变成灰字 "till 8:40"。点朋友 → 他的小卡；点外面或 ✕ 收起。
  - 点你的 "+" → "How long are you free?"：1 / 2 / 3 hr / Until…，实时显示 "Free till 8:40 PM · 2 hr"，"Visible to" 一行，"They see you’re free now, not for how long."，按钮 Go。
  - Go 之后：toast "Friends can see you’re free"，你的果子变成有圈的，列表里是 "till 8:40"。再点 → 按钮变 Update，下面 "Stop showing I’m free"。
  - ⬜ Discover 的抽屉还是旧的 Till 8 / 9 / 10，下一步换成同一个时间 sheet。
- ✅ 点这串果子本身 → 打开 Free now 列表（谁有空、发消息、一起约）。
- ✅ Discover 看完没有加入时，最后一屏有 "Nothing fits? Let friends know you’re free"，点了同样是挤进 free 那一串。
- ✅ "free" 只表示"朋友能看到我有空"；找局永远叫 Discover。
- ✅ This weekend 保留。
- ⬜ Discover 不推荐和你已加入的 plan 撞时间的局。

## 3. 谁能看到 plan、谁收到通知
- ✅ 只给朋友看；host 可以打开 "Friends can bring friends"，让朋友的朋友也能看到和加入（显示 "via Jess"）。
- ✅ "谁能看到"（分组 + 排除的人，被排除的人永远看不到）和"公开 / 不公开"是两个独立设置。
- ✅ 公开（On the map）：出现在所选朋友的 Home；点过 I'm free 的人收到一次弹窗；其他人只看到一个安静的小圆点，不推送。
- ✅ 不公开（A few who fit）：不上地图，只发给有空并且合适的朋友。
- ✅ Make a plan 的 Send 上方写清楚谁会看到、谁会收到通知。
- ⬜ 对一个人的四个动作，从轻到重。任何动作都不强制别人加入或退出 plan：

| | Mute | Remove friend | Restrict | Block |
|---|---|---|---|---|
| 对方会不会知道 | 不会 | 不通知，但可能慢慢发现 | 不会 | 不会：他看到的我和删号一样（"Hourberry user"） |
| 好友关系 | 保留 | 解除，双方都可以再加 | 保留 | 解除，他不能再加你 |
| 私信 | 正常，只是不推送 | 旧聊天留着，不能发新消息 | 他那边显示正常发出，你收不到 | 旧聊天留着，输入框没了，不显示发送失败 |
| 你的 I'm free | 他照常看得到 | 看不到 | 看不到 | 看不到 |
| 你 host 的局 | 他照常看得到 | 看不到；开了 Friends can bring friends 可能通过 via 看到 | 看不到 | 看不到，包括 via |
| 共友的局 | 正常 | 正常 | 正常 | 正常 |
| 提醒你 | 不提醒 | 不提醒 | 卡上一行 "Taylor is going · you restricted / blocked them" + 点 Join 弹窗确认 + 他后来加入时私下提醒一次 | 同左 |
| 你的 Picks | 正常 | 正常 | 不推荐有他的局 | 不推荐有他的局 |

  - 被 Restrict 的人永远不会知道。
  - Block 照 Instagram：被拉黑的人看到灰色果子 + "Hourberry user"，点进来 "This account isn't available"，搜不到；和删号完全一样，所以分不出来。任何地方都不写 blocked。
  - 不是好友不能发私信（包括 Requested 还没通过的）。
  - 加入时的弹窗："Taylor is going. You'll both be in this plan and see each other in the chat." [Join anyway] [Cancel]
  - Remove friend 之后，双方都不会再出现在对方的 People you may know 里。

## 4. 加入
- ✅ 动词只有一个："Join"。点一次就加入，底部出现 Undo。
- ✅ 通知授权要等 Undo 消失以后才问，并且点了 Undo 就不问。
- ✅ 人数（12/2）：Make a plan 句子里直接打数字（"with 4 people"），默认 4，2–199，最少 = 你 + 你邀请的人。
- ✅ 满了（12/2）：plan 从别人的地图、列表、Discover 里消失。只有已加入的人、房主自己、房主邀请的人还看得到。
- ✅ Waitlist 只给房主邀请的人：满了以后被邀请的人看到 "Full · waitlist"，按钮 "Join waitlist" → "On the waitlist"。
- ✅ 空出位子：不给任何人留位，房主也不挑人。plan 重新出现在地图和推荐里，同时推送给排队的人，谁先点 Join 谁进。
- ✅ "Held" 只出现在房主自己留座的时候（下面这条），别的地方都不写。
- ✅ 留座：网页邀请自动留 15 分钟；被邀请的人可以请邀请人帮忙留到开始（"Ask Mia to keep it"）；plan 页显示 "Held · 12 min left"，可以选 Keep till 7 / Release。
- ⬜ 加入后不要直接进入已经有"你"发过消息的群聊。

## 5. Plan 的两种类型
- ✅ 定了时间的：Tonight 7:00–8:30。超出你有空的时间，标 "Runs past 9"。
- ✅ 只定了日期的：Sat · time TBD，按钮写 "I’m in for Sat"，之后大家一起挑时间；"Still deciding the time?" 只在这种 plan 出现。
- ✅ 必须凑满人的 plan（Must fill）：写清截止时间，不够人就取消并通知大家。
- ⬜ Make a plan 能改结束时间（现在结束时间固定等于有空到几点）。

## 6. 没人加入
- ✅ 开始前 30 分钟提醒 host：扩大到朋友的朋友，或者取消。

## 7. Recap
- ✅ 只有一次，第二天早上：先问怎么样，再看认识的人。

## 8. 地点：Want to go / Save
- ✅ Want to go：跟着你默认"谁能看到你"的设置；点了以后提示谁能看到。
- ✅ Save：只有你自己能看到。
- ✅ Bingo 只算 Want to go，私人收藏不会被看到。
- ✅ 从截图存地点：搜索 → 相机图标。
- ✅ Plan here 要带上这个地点进 Make a plan。
- ✅ 地址和落点（12/1）：搜索可以直接搜街道地址；长按地图空白处可以放一个 pin（没名字的地方）。两者都能 Save、Plan here。
- ✅ 地图搜索时的面板（12/2，学 Apple / Google Maps）：点搜索框就把面板拉满，结果紧贴在搜索框下面，键盘在下面也能看到结果；滑动结果收起键盘；按键盘的“搜索”收起键盘、面板回到一半，地图上标出结果；点一条结果，面板回到一半显示它的卡片；再点搜索框又拉满。地址那一行只在像地址时出现（数字 + 空格 + 街名，比如 “950 Colorado”），只打数字不出现。
- ✅ Make a plan 里点地址 / pin 可以改叫法：直接用地址 / My place / 朋友家（选人）/ 自己起名（pin 还能选图标）。系统不猜地址是不是住宅。
- ✅ 底部开关“Only people who join see the address / spot”：地址默认开，pin 默认关，公共场所没有这个开关。开着时加入前只看到区域。
- ✅ 到达说明：发出去以后主人在 Plan 页 Meet at 下面加（快捷词：Text me when here、Buzz apt、Street parking、Side gate），只有加入的人看得到；第一次有人加入时聊天里提醒主人一次；加了或改了会在聊天里留一条系统消息。
- ✅ 第一次在 My place 发 plan 后问一句“存成 Home 吗？”；Home 的到达说明可以勾“以后在 Home 的 plan 都用这个”。

## 9a. 地图和 Discover 的分工
- ⬜ 地图：公开的局（On the map），被允许的朋友都看得到，自己逛。
- ⬜ Discover：只放不公开的局（A few who fit），每次 3 张，只推给有空、合适的人。不够 3 张时有几张放几张，不加结束卡，圆点下面一行灰字 "That’s all for today · New plans tomorrow."；一张都没有时才放整张空卡。地图上已有的局不进 Discover。（原型里的推荐还是 Tacos / Climbing 这些地图上的局，要换成不公开的局。）
- ✅ Discover 页标题 "Just for you"，下面 "Quiet plans till 9 · Not on the map"。
- ⬜ 每张都必须有理由行，这是这类局的钩子。

|          | 地图上的局             | Discover 里的局                 |
|----------|------------------------|---------------------------------|
| 谁决定给谁看 | 房主选分组             | 系统挑有空、合适的人            |
| 房主心态   | 谁来都行               | 想见某类人，但不想直接问        |
| 规模       | 偏大，4–8 人           | 偏小，2–3 人                    |
| 没人加入   | 大家都看得到           | 没人知道                        |
| 对应 persona | Jess、Nina           | Mia                             |

- ❓ Make a plan 里 "A few who fit" 改得更有温度，例如 "Quietly, to a few who fit"。

## 9b. 加入（Team 8 测试后，11/4）
- ✅ 按钮叫 "Join"，不再叫 Take a seat（会被误解成选座位）。
- ✅ 在 Discover 里点 Join：留在这张卡上，卡上出现 "✓ You’re in"，你的果子坐进空位；按钮变成 "Open plan chat"，自己决定什么时候进群聊。底部 Undo。
- ✅ 从别处加入：先到 plan 页（M 10），不直接进群聊。
- ⬜ 加入时不写留言（去掉 Join with a note 这一步）。

## 9. Plan 卡片（加入前只有这一个视图）
- ⬜ 加入前只有这张卡。Picks、地图 pin、列表、邀请打开的都是它（pin / 列表 / 邀请从底部升起）。原 M04 删掉，不做单独的详情页。
- ⬜ 卡上放"会让你说不去"的信息；点开卡片放"决定去了才用得上"的信息。
- ⬜ 一张卡一次只有一个主视觉：默认人视图，右上角切到地图视图，下面的信息不动。切换状态在这一组卡里保持。
- ⬜ 左右滑只是上一张 / 下一张，卡还在。Skip = 不感兴趣，这张卡拿掉。加入只能点 Join。

卡上必须有：
- 谁在：果子，每颗下面写名字。
- 做什么、在哪：标题。
- 几点到几点；超出你有空的时间标 "Runs past 9"。
- 多远：用时间，例如 "8 min walk"。
- 座位："2 of 5 seats left" / "Full · waitlist open" / 必须凑满的写截止时间。
- 主按钮 Join，加 Skip。
- 一行理由（见下）。

有就显示，没有就不占位置：房主留言（只显示一条、一行，从房主果子上冒出来）、Premium 星、via Jess、**费用**、**年龄限制（21+）**。

点开卡片以后，按这个顺序：
1. 全员名单，每个人写和你的关系（"Ana · Jess’s roommate"、"2 mutual friends"）。
2. 所有留言。
3. 到场信息：地址、停车、怎么付钱。在家办的局加入前只写区域。

理由行（每张卡只写一条，取优先级最高的）：
1. 有 close friend 在："Lena’s in"
2. 最近见过、认识的人："You met Sam at Rooftop, Fri"
3. 地点在你的 Want to go 里："You wanted to go here"
4. 房主是朋友的朋友："Jess’s friend Noor is hosting"
5. 都没有，写时间合适："Ends before you’re busy"

果子（头像）显示：
- 最多显示 4 颗：房主加 3 个你最熟的人（按熟悉程度挑，不按加入先后）。
- 其余合成一颗 "+N"，点它打开全员名单。
- 你的空位一直显示，满了才不显示。
- 名字行跟着显示的人走："Jess, Lena, Sam +5"。
- 座位统一写成 "2 of 5 seats left"。

## 10. 头像
- ⬜ 每个人的头像都是一颗果子，不用照片（老师：照片会毁掉整体感觉）。名字永远写出来。
- ⬜ 头像编辑器：在 onboarding 和 Edit profile 里，选果子的形状、颜色、表情、配件（眼镜、帽子）、背景色。要抽象，不做头发这类太写实的东西。
- ⬜ 两种大小：大号（卡片、plan 页）是完整角色，名字写在果子下面；小号（地图 pin、列表、有空那一列）只留形状，里面写首字母。
- ⬜ 点 Join：你的果子落进空位，所有人的果子挤成一堆，然后过渡到 plan 页。plan 页上就是这堆果子，像乐队合照。

## 11. 加入后的 plan 页
- ⬜ 地图上每个人一条线连到目的地，一眼看出谁快到了、谁会迟到（老师 Nov 4 主动提的）。

## 12. 加载页
- ⬜ 几颗果子聚成一串小点，下面写 "Free time is sweeter together."（12/1：开屏文案必须是这句；动画方案还在选）

## 13. People 页（还没做）
- ⬜ Close friends 置顶；其他人有空的排前面，再按最近一起出去的时间排；每个人只出现一次。
- ⬜ 去掉顶部的分组标签条；People you may know 和邀请通讯录移进 Add。
- ⬜ 右上角 Add 是一个小菜单：
  - Squeeze in：大家一起晃手机互相添加（可以多人），晃完先确认 "Ren and Theo found · Add both?"；同一页下面放二维码，另有一个按住按钮的方式给不方便晃的人。
  - From contacts：On Hourberry（Add）→ You may know（Add）→ Invite（Text）。已邀请的显示 "Sent · Resend"。
  - Share invite link：直接打开系统分享面板。
- ⬜ Groups 编辑页：从 People 页底部 "Groups · N ›" 进入，也从"谁能看到你"抽屉的 Edit 进入（同一个页面）。可以新建、改名、加减人、删除。
- ⬜ 个人页显示这个人的分组标签，可以直接加或去掉。
- ⬜ 个人页的 ⋯ 菜单：Mute → Remove friend → Restrict → Block（规则见 §3）。
- ✅ 新用户 0 个朋友时：点 I'm free 先引导加人或探索地点。

## 14. 其他已定
- ✅ Premium：头像右上角一颗星，点一下有说明。
- ✅ 离开群聊等于退出这个 plan。
- ✅ 新用户的推荐不能是陌生人，至少是朋友的朋友，并显示关系。
- ✅ 通知设置：Plans while I’m free（弹窗）、New plans from friends（小圆点，默认关）、Morning recap。
- ✅ 搜索可以搜区域（Hollywood 等），显示 "5 plans in Hollywood"。
- ✅ 节日套装（12/1）：一整套造型（帽子 + 手上的东西）。当天参加或发起一个 plan 才能拿到。没拿到的显示原图 + 小锁 + 日期，能试穿，试穿时弹一个小提示说怎么拿；节日过了没拿到的照样显示，小锁 + “Missed”，拿不到了。Thanksgiving 免费，人人都有；不做 Fourth of July。套装和 Top / Extras 互相替换，不锁：穿上套装，原来的 Top 和 Extras 自动脱下（选回 No set 会还原）；穿套装时再选 Top 或 Extras，套装自动脱下。颜色、表情、背景随便选。
- ✅ 房主页（12/2，C）：没有 Details / Chat / Manage 分段。从上到下：总览卡（果子 + “3 going · 2 seats left ›” 点开人员抽屉；标题、时间、地点、谁能看到，点哪改哪）→ Wants to join（有人等才出现；写还剩几个位置；最多显示 3 个，多了 “See all”；满了 Let in 变灰 “Full”）→ 快开始时的人员状态 → Plan settings（Stop new people joining / Who can join）→ Call it off。
  - 改时间：滚轮选日期 + 时间，长度不变；改地点：直接搜索。两种都写 “Save · 3 people get a ping”。
  - 人员抽屉：“4 of 6 spots taken · Change”（改人数）→ 两行：Add people（打开选人：搜索 + 圆圈多选，底部 “Invite 2”；已邀请的变灰）/ Share invite link → Wants to join → Invited → Waitlist（满了才出现）→ Who’s in（× 移出）。
  - 有人退出：房主收到通知 “Kai can’t make it anymore”，页面上不再列 Left。
  - Chat 入口：加入后（包括房主）plan 页右下角一个浮动按钮 “Chat”，有未读显示数字；没加入的人没有。抽屉打开时被盖住。
- ✅ 快开始（开始前 1 小时到结束）：plan 页一块 “Starts in 20 min”，按人列 Here / 8 min away · may be late（黄色）/ Not sharing，自己那行可以 Share location。群聊顶上只有一条时间条（时间 · 地点 · leave by + Directions），不放地图（12/2 照交接包改）；Share location 在 plan 页自己那行。
- ✅ 列表（12/2）：选谁能看的地方只选不改（圆圈在左），下面 “+ New list” 和 “Manage lists ›”。编辑和新建是同一个界面：名字当标题、搜索、“In this list” / “Add from friends” 点圆圈加减，新建时多一个 “Start from a plan”。Close friends 不能删、不能改名，里面的人可以改。Lists 页没有 Edit，点一行就进编辑。
- ✅ Directions 是次要按钮（白底），不用主色。
- ✅ 房主取消 / 移出（12/2）：参加的人正开着这个 plan 时，屏幕中间弹窗（灰色遮罩）。取消："Jess called off Tacos at Leo’s" + 房主写的话（灰字，加引号；没写就不放）+ OK；点 OK 回到 Plans，这一行变灰写 "Jess called it off"，留到原定结束时间。移出："You’re no longer in Tacos at Leo’s" / "It’s off your plans now." + OK，不说是谁、为什么，Plans 里这一行直接消失。
- ✅ 进行中（12/2）：卡片头图从房主一个人换成在场的人站一排（最多 4 颗）+ "Happening now" / "Noor, Jess + 6 are in"；时间行 "Started 12 min ago"；按钮 "Join now"。地图 pin 的浅紫胶囊从开始前 30 分钟一直显示到结束（开始后写 "Now"）。Home 列表右边时间换成主色 "Now"。
- ✅ 地图标记（12/2，D3）：Plans 和 Spots 同一种标记——左边带小尖角的方块（Plans 放房主果子，Spots 放类别图标），右边一样高的标签只写一行名字；选中才多出第二行（Plans：时间 · 人数；Spots：谁想去）。缩小地图只剩方块。挤在一起的合成叠起来的方块 + 数字，点了放大。你加入的方块一圈主色；时间不合适 / 过去的变淡。
- ✅ 徽章 “Best time to catch me”（12/1）：有足够的计划数据时，系统先猜一个（比如 “Weekday evenings”，写明依据），点 Looks right 确认；没数据或点 Change 时自己选：Weekdays / Weekends / Pick days（挑具体星期）+ 时段多选（Mornings / Lunch / Afternoons / Evenings / Late）。只有一组，不再“加好几段时间”。

## 15. Home 抽屉里的 plan 列表（11/4 定）
- ✅ 不按时间筛选（去掉 Now / Tonight / Week），改成按时间分组，一直往下滑：You’re going → Fits your free time（没开 I’m free 时叫 Starting soon）→ Later tonight → This week。
- ✅ 每一行：左边果子串（最多 3 颗，多了合成 +N）→ 标题 → 🕒 几点到几点 → 📍 多远（一律写分钟）→ 谁在 + 剩几个位置。
- ✅ 超出你有空的时间，时间后面加粗写 "Runs past 9"；只剩 1 个位置时加粗。
- ✅ 在家办的 plan 只写区域和大概几分钟（"Highland Park · ~15 min drive"），加入后才给地址。
- ✅ 列表里不放留言，留言在 plan 卡里看。
- ✅ 列表行不放 Join：点一行打开 plan 卡，在那里加入。
- ✅ Plans 和 Spots 两个图层都显示有空的那一列果子：这是"有人很有空"的信号，点开可以直接约他们。

## 16. Chats 列表（12/2，照 chat 交接包）
- ✅ 顶部搜索框，下面三个筛选 All / Plans / Friends。
  - All：所有聊天按最后一条消息的时间排；发一条消息，这一行跳到最上面。
  - Plans：按局的日子分组（Today / Saturday / Dec 12），右边写局的开始时间。
  - Friends：只有私聊。
  - 有未读的筛选按钮右上角有小圆点。
  - 结束的局不在 Chats 里，去 Plans → Past 打开那个局，里面有它的聊天（只读）。
- ✅ 列表时间：今天的只写几点（6:34 PM）；昨天写 Yesterday；这周写星期几（Mon）；更早写 "Dec 12"。
- ✅ 局的头像：局的类别插图放在浅灰圆角方块里，不放人。私聊用对方的果子。
- ✅ 私聊：
  - 聊天记录最上面是大果子、名字、"● Free till 9:30 PM"、"You met at Rooftop hang · Fri"、View profile。
  - 往下看消息时，大卡片滑出顶栏，顶栏才淡入小头像、名字、"● Free till 9:30 PM"。两个不同时出现。滑过的内容在顶栏下面淡出。
  - 顶栏右边一直放日历加号（Make a plan）和 ⋯。
  - 对方消息旁边不放头像。
  - 对方有空时，聊天里插一行 "● Sam is free till 9:30 PM · Make a plan"，跟着聊天记录走；输入框上方不再放常驻的条。
- ✅ 搜索聊天：结果分 Chats（名字命中）和 Messages（消息命中）两组，命中的字高亮。

## 17. 聊天里面（12/2）
- ✅ 输入框：左 + ／中间输入框，贴纸按钮在输入框里面右侧／右边麦克风，有字时变发送。
  - 点 + 或贴纸，下面换出的面板跟键盘一样高（276），页面不跳。
  - 贴纸面板打开时，贴纸按钮变成键盘图标，点了切回键盘。
  - + 里有 Photos、Camera、Location；私聊多一个 Make a plan。+ 打开时按钮变成 ×。
- ✅ 语音：按住麦克风录，往左滑取消，松手发送。播放时波形跟着走。
- ✅ 贴纸：五个果子各一套，每套 12 个：I'M FREE、I'M IN!、OMW、5 MIN!、HERE!、WHERE R U?、SAVE ME A SEAT、SORRY…、HUNGRY、LOL、THAT WAS FUN、THANK YOU。你发的用你的果子，别人发的用他的果子。果子没有嘴；字是真文字（SF Pro Rounded／Nunito 900，#2A1F7A）。
- ✅ 状态行：聊天中间一行灰字，前面一个小圆点，不放头像。绿点：`Sam is on the way`、`Sam is here`；橙点：`You're running 10 min late`；后面带 ` · 6:28 PM`。
- ✅ 系统行（谁加入、改时间等）不放头像。
- ✅ 已读：局里写 "Seen by Jess, Sam"，3 人以上写 "Seen by everyone"；私聊只写 "Seen"。
- ✅ 时间分隔：一行灰字 "Friday 11:40 PM"，日子加粗。（12/2）
- ✅ 长按一条消息：背景模糊，上面一排表情（❤ 👍 HA !! ?），消息浮起来，下面菜单 Reply / Copy / Report（自己的是 Unsend）。双击直接点红心。表情挂在泡泡角上，多人点了写数字。选中的表情用浅主色底。（12/2）
- ✅ 回复：输入框上方出现 "Replying to Sam" + 原话，× 取消；发出去的泡泡里先显示一行引用。（12/2）
- ✅ 私聊里的邀请：一张卡（类别图标、局名、时间地点、谁去了几人），按钮 Join / Details；加入后变 "You’re going"。（12/2）
- ✅ 局群聊：对方消息放 32 果子头像，连着发的几条只在最后一条旁边放一个，名字在第一条上面。快捷回复（On my way / Here / 10 min late / Can't make it）只在今晚的局出现。
- ✅ Can't make it：底部弹窗 "Can't make it?" / "Only Jess will know. Your seat opens up for someone else." / 红色 [Give my seat back] / 灰色 [Keep my seat]。选了以后聊天里只有你看到一行 "You gave your seat back · only Jess knows"。
- ⬜ 还没定：群聊 + 里的 ETA / AA 分账；状态要不要同步到局群聊顶部那条。

## 18. 局的类别（12/2）
- ✅ 发起局时选 8 个大类之一：Eat / Coffee / Drinks / Outdoors / Active / Fun / Home / Anywhere。只分大类：tacos 归 Eat，唱 K、电影、桌游归 Fun，攀岩归 Active，爬山归 Outdoors，在谁家归 Home；没选的用 Anywhere（定位针）。
- ✅ 图标是黄、奶油、浅紫、深紫的扁平插图，大多歪 10 到 20 度，房子是正的。
- ✅ 用在：Chats 的局头像、个人页 Hosting 行（灰卡上放白色圆角方块）、Make a plan 的 “Let’s do ___” 小胶囊（白色圆里）。地图先不换（pin 是人）。（12/2）
