# Hourberry · 边界情况（Edge cases）

状态：**已定** = 定了；**原型已做** = hi-fi 原型里能点；**待确认** = 还在等 Dakota。

每条的样子见预览页 "Hourberry edge cases"（点上面的标签切换）。

原型里没画、但真实用户会遇到的情况。Expo 做每一屏时照这份做。
英文是 app 里的文案；中文是说明。
标记：**已有** = 原型 / RULES 里已经这样；**建议** = 我定的，Dakota 没反对就按这个做；**❓** = 要 Dakota 拍板。

---

## 一、人数

### 1. 不同人数时，头像怎么显示 · 已有（照原型做）
| 位置 | 显示 |
|---|---|
| plan 卡、plan 页 | 大果子 = 房主；下面一小串最多 3 颗 + "7 going · 2 seats left" |
| 列表行、聊天列表 | 只放房主一颗（11/24 定） |
| 地图 pin | 房主果子 + 标题 + "8:30 PM · 3/5" |
| free 那一列 | 你 + 3 颗 + "+N"；N ≥ 100 写 "99+" |
- 名字行："Just Jess so far" / "Jess and Lena" / "Jess, Lena and Sam" / "Jess, Lena + 3 going"。
- RULES §9 写的"最多 4 颗"、§15 写的"列表 3 颗"都比原型旧，下次改 RULES 时按上表更新。

### 2. 人数怎么填、上限 · 已定（12/2）
- Make a plan 句子里点数字直接打字，弹数字键盘；默认 4；2–199。
- 最少 = 你 + 你邀请的人。打少了自动改回最小值，toast："At least 2, including you" / "At least 4: you and the people you invited"。
- 打超过 199 自动改成 199。

### 3. 满了 · 已定（12/2）
- 满了的 plan 从别人的地图、列表、Discover 里消失。还看得到的人：已加入的、房主自己、房主邀请的。
- 没有公开的 waitlist。只有房主邀请的人能排：卡片 "Full · waitlist"，按钮 "Join waitlist" → 灰色 "On the waitlist"，toast "You’re on the waitlist · we’ll ping you if a seat opens"。
- 有人退出空出位子：不给任何人留位，房主也不挑人。plan 重新出现在地图和推荐里，同时推送给排队的人："A seat opened in Tacos"，谁先点 Join 谁进。
- 理由：房主有选择权，没被选上的人会怪他。
- "Held" 只在房主自己留座时出现（RULES §4 留座），别处不写。

### 4. 房主页 · B 原型已做；12/2 重新考虑（C：页面本身就能改，点哪改哪）
- 房主的 plan 页分段 Details / Chat / Manage，只有房主有 Manage；有人等 Let in 时标签上红色数字。Details 和参加的人看到的一样。
- Manage 从上到下：时间 / 地点 / 人数 / 谁能看到（点一行进编辑，没有单独 Edit）→ Wants to join（Let in、×；满了 Let in 变灰 “Full”）→ Invited（还没回的）→ Waitlist（满了才出现，“You invited · waiting since 7:02”，下面 “When a seat opens, they all get a ping. First to join gets it.”）→ Who’s in（你 · host 最上，别人右边 × 移出）→ Left（只有房主看得到，“Left at 6:35 PM”）→ Stop new people joining / Who can join → Call it off。
- 移出一个人、有人排队时：toast “Noor removed · Theo and Bea got a ping”。
- ⋯ 菜单里房主只剩 “Manage plan”。
- 测试：`jump('host')`、`jump('manage')`。

### 5. 只剩房主自己 · 已有 + 补全
- 卡片名字行："Just Jess so far"（已有），其余都是空位。
- 房主的 plan 页顶部一行："Everyone left. Keep it open or call it off?" [Keep it] [Call it off]
- 开始前 30 分钟照常提醒房主（RULES §6）。
- 地图上照常显示，人数小数字不显示。

---

## 二、地图

### 6. 同一个地点好几个 plan · 建议
- 地图上跟第 7 条一样合成一个点。
- 点开地点页，最上面一块 "3 plans here today"，每行跟列表行一样（原型的地点页现在没有这一块）。

### 7. 很多 plan 挤在一小块 · 已有
- 原型已有（11/30 定的 B）：缩小地图时挤在一起的 plan 合成白色胶囊 "4 plans" + 房主果子，点了放大。
- 你加入的、你发起的 plan 不合并。

### 8. 附近一个 plan 都没有 · 已有（照 Figma）
- 抽屉里用 Figma 的空状态：插画 looking-for-plans（草莓拿望远镜，矢量）+ "No plans near you yet"。
- 新用户（0 个朋友）：下面 "Start one, or add friends to see theirs." + [Make a plan] [Add people]（Figma S19）。
- 有朋友的人：下面 "Start one and friends who are free get a ping." + [Make a plan]。
- Spots 图层没有收藏："No spots yet" / "Save places you want to try."

### 9. 没给定位权限 · 已定（12/2，C，原型还没改）
- 地图上不放东西（去掉现在那条黑色提示）。抽屉最上面一张灰卡：定位图标 + “Location is off” / “Turn it on to see plans near you.” + 小按钮 “Turn on”。
- 地图停在上一次的位置；没有就停在洛杉矶。距离改写区域名。

### 10. free 那一列朋友很多 · 已有 + 补全
- 竖列：你的果子 + 3 颗 + "+N"（已有）；N ≥ 100 写 "99+"。
- 展开的 "N free now" 列表：close friends 在最前，再按最近一起出去的时间排（同 RULES §13）。超过 20 人时顶部加一个搜索框。

---

## 三、我是参加者时，plan 变了

### 11. 房主改了时间或地点 · 已定格式（12/2）
- 系统通知统一格式：App 图标 · HOURBERRY · 时间；第一行加粗 plan 名，第二行一句话。App 图标位置以后换成这个 plan 的头像（待定）。
- 文案："Jess moved your plan to 8:00 PM." / "Jess moved your plan to Guisados." / "Kai called off your plan." / "A seat opened. First to join gets it."；被移出是静音通知 "You’re no longer in this plan."
- Plan 页改过的那一行旁边 “New” 小标签，看过一次消失；聊天里系统消息 “Jess changed the time · 7:00 → 8:00”。

### 12. 房主 Call it off · 已定（12/2，原型已做）
- 参加的人正开着这个 plan：屏幕中间弹窗（原型现有弹窗样式，灰色遮罩）。标题 “Jess called off Tacos at Leo’s”，下面灰字是房主写的话（加引号，不重复名字；没写不放），按钮 OK。
- 点 OK 回到 Plans，这一行半透明，副标题 “Jess called it off”，点它再看一次弹窗，留到原定结束时间。地图 pin 马上消失，没有 recap。
- 测试：`jump('calledoff')`。

### 13. 我被房主移出 · 已定（12/2，原型已做）
- 同一种弹窗：“You’re no longer in Tacos at Leo’s” / “It’s off your plans now.” + OK。不说是谁、为什么。点 OK 回到 Plans，这一行直接消失，聊天也从列表里移除。
- 测试：`jump('removed')`。

### 14. 我 ask to join 被拒 · 建议
- 不发推送。卡片上的按钮从 "Asked" 变回灰色 "Not this time"，点不了。
- 不写 "declined"，也不说是房主拒的（被拒很伤人，Luma 会发邮件，我们不发）。
- 这张卡从我的 Discover / 列表里拿掉。

### 15. 正在进行 · 已定（12/2，原型已做）
- 卡片头图：房主一个人跑 → 在场的人站一排（最多 4 颗带脚的果子），“Happening now”，下面 “Noor, Jess + 6 are in”。时间行 “Started 12 min ago”，按钮 “Join now”。
- 地图 pin 的浅紫胶囊从开始前 30 分钟一直到结束，开始后写 “Now”。Home 列表右边时间换成主色 “Now”。
- 结束后 pin 消失，Plans 移到 Past，聊天 24 小时后关；第二天 recap。
- 测试：`jump('live')`。

## 四、文字长度

### 16. 名字、标题、地点很长 · 已定名字（12/2）
- 名字：注册时问 “What should friends call you?”（First name），最多 20 个字；Edit profile 改名也统一成 20（现在是 30，待改）。剩 5 个字时右下角出现计数 “17/20”。参考：Discord 显示名 32、X 50，它们放全名，我们只要名。
- 卡片上的 “7 going · 2 seats left” 胶囊永远一行，不换行。
- 标题最多两行；列表行、pin、推送一行 “…”。地点名一行 “…”，plan 页全名。
- 系统字号调大：多给一行，不缩字号。

### 17. Bio 80 字、兴趣 5 个 · 建议
- Bio 最多 3 行，个人页上全显示。
- 5 个兴趣标签：一行放不下就换行，最多两行。
- Expo 要用最长的假数据测这一屏（"Wolfeschlegelsteinhausen" 这类长名字 + 80 字 bio + 5 个长兴趣）。

---

## 五、出错和等待

### 18. 断网、加载失败、保存失败 · 部分已定（12/2）
- 用固定组件 toast（深色、上方、左右 16、圆角 16，和 Undo 那个一样）：
  - 保存失败："Couldn’t save" + 右边按钮 "Try again"。填的东西都保留。
  - 没网："You’re offline" / 第二行 "We’ll send your changes when you’re back."，一直留着直到有网。不用顶上的黑色通栏。
- 整页加载失败：页面中间 "Couldn’t load this" / "Check your connection and try again." [Try again]。插画待出（会让 GPT 出图，Dakota 矢量化，果子保持一致）。
- 列表里一块失败：那一块位置一行灰字 "Couldn’t load plans · Try again"。

### 19. 加载中 · 建议
- 列表、卡片、个人页：灰色骨架（形状跟真内容一样），不用转圈。
- 加载少于 0.3 秒：什么都不显示，直接出内容（防止一闪）。
- 开屏：只有第一次打开用开屏动画（RULES §12）。

### 20. 点了 Join / Send / Save，在等服务器 · 建议
- Join / Save：先当成功（马上变成 "✓ You’re in"、按钮变状态），失败了再退回并出 toast "Couldn’t join. Try again."。
- Send 消息：消息马上出现，旁边一个小灰钟；失败了变成红色 "Not sent · Tap to retry"。
- 会花钱或改别人状态的（Call it off、Remove、Block）：按钮里放小转圈，点不了第二次，成功了才关弹窗。

### 21. 两个人抢最后一个座位，我慢了一步 · 已定（12/2）
- 卡片（和取消 / 移出同一种弹窗），上面是震惊的 raspberry（`assets/il-missed.svg`，Figma visual branding 里的矢量）。
- 被邀请的人："The last seat was taken" / "We’ll ping you if a seat opens." [Join waitlist] [Keep exploring]。
- 没被邀请的人（不能排队）：同一标题 / "More going on tonight." [Keep exploring]。
- Keep exploring 回到他来的地方：Discover → 下一张卡；地图 → 回地图；邀请 → 回 Plans。

## 六、新用户 / 关系

### 22. 只有 1–2 个朋友 · 建议
- 地图：照常显示他们的局 + 朋友的朋友的局（RULES §14 推荐至少是朋友的朋友）。
- free 那一列：只有你自己时，只显示你的果子和 "+"，不放空位。
- Discover：推荐不够 3 张时有几张放几张，不加结束卡（左右翻的卡，翻到最后就是结束）。圆点下面一行灰字 "That’s all for today · New plans tomorrow."。已定（12/2）
- 一张推荐都没有：整张卡，睡着的蓝莓（st-dnd，和 nofriends 同一张）+ "That’s all for today" / "New plans tomorrow." [Add people] [Let friends know you’re free]。
- 0 个朋友：已有（nofriends）。

### 23. 我被别人 Block · 已定（12/2，照 Instagram）
- 被拉黑的人看到的我，和删号一模一样：灰色果子 + "Hourberry user"。点进来是 "This account isn't available"。分不出是被拉黑还是删号。
- 搜不到我；我的局他看不到（包括 via）。不推送，任何地方都不写 "blocked"。
- 旧聊天留着，输入框没了（不再显示 "Not delivered"，红字会暴露）。他发过的 plan 邀请变成 "Plan no longer available"。
- 共友的局里还是可能遇到，沿用 RULES §3 加入前的提醒。

### 24. 我加了别人，对方还没加回 · 建议
- 对方个人页：按钮从 "Add" 变成灰色 "Requested"，点一下可以 "Cancel request"。没有 Message：不是好友就不能发消息（12/2）。
- People 页：不放进朋友列表；放在 Add 菜单里一组 "Sent · 2"。
- 对方那边：People 页顶部 "Taylor wants to add you" [Add back] [Not now]。"Not now" 不告诉我。
- 请求 30 天没回就自动消失，两边都不提示。

---

## 七、我补的

### 时间
25. **跨午夜的 plan**（11 PM–1 AM）：时间写 "Tonight 11:00 PM–1:00 AM"；第二天凌晨列表里还算 "Tonight"，过了结束时间才算过去。
26. **我加入的两个 plan 时间重叠** · 已定（12/2，原型已做）：不弹窗。卡片时间那行下面一块黄色提醒（日历图标）"Overlaps Tacos"，点 Join 直接加入。不禁止。跟 "Runs past 9:00 PM"（时钟图标）同一种样式（STYLE-SPEC 黄色）。
27. **只定了日期的 plan，到了那天还没定时间**：当天早上提醒房主 "Pick a time for Saturday?"；中午还没定，卡片写 "Time TBD · ask Jess"。
28. **Must fill 没凑够人**：截止时间到了自动取消，推送 "Climbing didn’t fill up, so it’s off."，其余同第 12 条。
29. **出门旅行（时区变了）**：时间一律按 plan 所在地显示；和手机时区不同时，后面加时区 "8:00 PM PT"。

### 房主和人数变化
30. **房主自己想退出**：房主没有 "Can’t make it"，只有 Call it off。"交给别人当房主"：**待定**（12/2 Dakota：先别定）。
31. **房主把人数改小到比已加入的人少**：不允许。打小了自动改回已加入人数，toast "4 people are already in"。
32. **房主改时间时有人已经在路上**：就是第 11 条，改动推送照常发；开始前 1 小时内改时间，推送带声音。

### 账号
33. **对方删号** · 已定（12/2）：灰色果子（只有眼睛）+ "Hourberry user"，和被拉黑一样（照 Instagram 的 "Instagram User"）。旧聊天保留，不能回复；他发的 plan 邀请变成 "Plan no longer available"。
34. **两个朋友同名**（两个 Sam）：名字后面带 username 首段，"Sam · @samk"，只在会搞混的地方加（同一个列表、同一个 plan 里）。
35. **名字里有 emoji**：用户自己输入的可以显示（我们不在 UI 里用 emoji，但不改用户的名字）；算进字数上限。

### 通知
36. **没给通知权限**：plan 被改、被取消，只能在 app 里看到。Plans tab 图标上一个小红点；打开 app 时 Plans 列表最上面显示变化。
37. **同一个 plan 很多变化**：10 分钟内合成一条推送，例如 "Tacos: new time, 2 people joined"。

### 聊天
38. **未读很多**：Chats tab 小红点写数字，超过 99 写 "99+"；聊天里一条 "12 new messages" 分隔线。
39. **群聊 12 个人**：消息上面写名字，自己发的不写；连续同一人只写一次（标准做法）。

---

## 要 Dakota 定的（汇总）
- 第 21 条：位置被抢的卡片（预览页 “Hourberry edge cases 2”），插画待出。
- 通知里 App 图标换成 plan 头像的样子。
- 第 30 条：要不要做“交给别人当房主”（先不定）。
- 以后要 Dakota 定的东西都附图。

参考：Luma 的 waitlist 是房主手动批准、拒绝会发邮件（[Luma · Waitlist](https://help.luma.com/p/waitlist)）；Meetup 取消活动会自动通知参加者，并且不能恢复（[Meetup · Canceling an event](https://help.meetup.com/hc/articles/360002881471)）。
