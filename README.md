# 小耳朵英语 · momoEn

四个年龄段共 1446 课，只提供美式英语。家庭精选覆盖 957 集故事和情境对话。另有 36 条小测录音。使用静态服务器托管 dist，或把整个 dist 复制到设备上，在支持本地文件的浏览器中打开 index.html。无需构建、账号或密钥。

## 离线版本和设备朗读

在仓库根目录运行 `python tools/library/offline.py /tmp/momo-bundles text hybrid full`。只想生成某种包时保留对应参数即可。完整解压后打开 index.html，也可以将解压目录直接用作静态站点。各版本都包含 1446 课的文本、字幕、图片和练习。

| 参数 | 随包音频 | 默认播放 |
|---|---|---|
| text | 无 | 全部用系统美音朗读 |
| hybrid | 148 条高清美音和 1 条原课程录音 | 精选录音，其他内容用系统朗读 |
| full | 完整音频库 | 精选录音，其他内容优先系统朗读，无可用音色时回退录音 |

播放设置可切换自动选择、系统朗读和优先录音，缺少录音时使用系统朗读。Web Speech API 只选择 localService 为 true 的 en-US 音色，按名称尝试匹配男女声，无法识别时使用不同美音或单声。音质、离线可用性、锁屏续播和首次播放手势要求取决于设备。没有可用声音时界面会提示安装离线美音或使用完整版。

系统按句意合并同一角色的短句。字幕跟随语音事件，句内画面参考单词边界和时间估算。暂停、切课或打开练习会取消未完成朗读，恢复时重播当前句。定时与听力时长按读完的句子实际用时结算。运行 `python tools/library/speech_test.py /tmp/momo-bundles` 在 Chromium 中测试两个精简包，使用模拟语音事件。真机仍需验证引擎发声、音质与锁屏播放。

## 第 27 版 · 四个年龄段的故事校订

本轮覆盖前两批之外的 884 集。与第 26 版相比，683 集改了英文正文或标点（其中 1 集也改了简介），52 集只调整断句，23 集只改简介，126 集检查后保留。低龄段保留有节奏的重复，校园故事整理人物动机与事件顺序，经典长篇修订识别错误和过时表达。长句优先在分句处换行，称谓与人名连读。29 集短篇和情境对话同步重制了录音。

[逐集清单](tools/listen/review.csv)记录全部 957 集。以第 26 版的 dist 目录为基准，运行 `node tools/listen/audit.js /path/to/v26/dist > tools/listen/review.csv` 可重建清单。脚本核对家庭实际播放片段、字幕、时间点、重复整行和称谓断行。词数按空格分隔，重复整行包含有意的儿歌和对白。本轮结合规则检查和重点改写，尚未由母语者逐句审听，也没有实测儿童重听意愿。

重建短篇前配置下文的 KOKORO 和 STORY_CACHE，然后运行 `python -m tools.listen.shorts`。对话的练习录音可在 voice.py 的 --dialogues 模式下加 --changed-only，仅根据英文台词摘要跳过已有文件。更换音色或角色时需完整重建。最后按第 26 版说明重新打包并校验。

## 第 26 版 · 重听故事里的线索

播放历史只存在本机。本轮先选年龄组开场、家庭初始列表和连播可达的故事，再覆盖日常与睡前专辑。11 集短篇更新录音，另有 33 集设备朗读故事更新台本和 1138 条逐句中文。进入家庭指南可直达小兔学说话、晚安森林、恐龙小镇、魔法厨房、海洋研究所、青春友谊。

重建时按下方音频说明配置 KOKORO 和 STORY_CACHE。先运行 `python -m tools.listen.openers` 从 dist/lessons.js 与 tools/library/series/club.py 生成 0–4、526–531 的家庭录音，同时同步练习版与时间轴。接着运行 `python tools/library/pack.py` 和 `python tools/library/checks.py`，最后运行 `node tools/library/family_test.js` 及 `python tools/listen/check_audio.py`。改过的录音与字幕需要另外试听复核。

## 第 25 版 · 家庭故事校对

本轮更新 29 集。小动物的一天中有三集重写并重制美音，玛妮的一天七集更新朗读文本和章节提示。小熊的一天、森林幼儿园、太空探险队和人工智能校园共 19 集提供 715 条逐句中文。其余使用段落提示的新系列以「本段」标明。四张专辑可从指南直达，网址片段分别为 #morning、#forest、#space、#campus。

逐句字幕使用与 txt 同名的 .captions 文件，每行按播放器切分后的英文原文、竖线、中文排列。修改台本后运行 python tools/library/pack.py，英文错位、缺译或多余行会让构建失败。.zh 仍用于章节跳转。设备朗读按章节与说话人合并短句。tools/listen/words.json 固定已有故事的复习词，避免一次改稿改变其他故事的复习计划。

## 第 24 版 · 100 集立体故事

新增 11 张完整动画专辑，覆盖 536–549、556–608 共 67 集。原速增加约 69 分钟的立体画面。所有动画专辑去重后共 100 集、1422 句，约 89 分钟。家庭指南提供 21 个直达入口。

- 小兔出门啦 #out、池塘边的小鸭 #duck、小鸡的农场 #farm、晚安小猫 #goodnight
- 小树邮局 #post、小熊餐厅 #cafe、海滩剧场 #beach、托比修理铺 #repair
- 校园声音地图 #map、蓝鸟风筝 #kite、科学社 · 纸桥 #bridge

共享角色在 dist/theater/stage.js 按台词序号取表情和视线。分镜脚本可以针对取物、做实验等动作覆盖默认姿态。轻量画面的静帧优化只在 Canvas 回退时启用，系统减少动态效果的偏好仍适用于两种画面。运行 python tools/library/theater_test.py 会逐集实绘代表帧，并按正向和逆向顺序检查每句的场景变换。

## 第 23 版 · 共享动画素材

六组新入口覆盖小熊的火车（#bear）、小动物的一天（#pets）、上学路上（#school）、旅途小插曲（#trip）、科学社（#science）和校园电台（#sound）。新增 21 集逐句编排，连同原来的短篇，10 张专辑去重后共 33 集。其余课程沿用轻量场景。

在 dist/theater.js 的 packs 中登记课号。每个分镜脚本导出 window.momoScene(h,id)，初始化一次后返回函数 (n,t)，按家庭对话的句子序号和句内进度 0 到 1 设置绝对姿态，保证倒退、跳句或暂停后重绘一致。课程模式的片头和复习由播放器分开处理。

共享舞台提供 h.kid 和 h.animal。dist/theater/props.js 的 h.prop(name,parent,x,y,z,scale,color) 用底部中心定位，返回可独立移动的组。24 种道具包括 train、bus、bike、boat、bag、book、pencil、ball、apple、box、chair、table、bed、shelf、clock、lamp、window、rug、tree、bush、cloud、flower、house、school。用 h.label 添加标牌。无需逐集下载模型或视频。

运行 python tools/library/theater_test.py 验证 WebGL、移动端尺寸变化、纯听、老设备和上下文丢失回退。

## 第 22 版 · 跟着台词看动作

四个年龄段各有一个三集动画专辑。入口为「听专辑」中的首张专辑，亦可在首页使用 #bunny、#kitten、#race 和 #radio。原有《雨天》课程加入家庭精选，混合版另带 5.mp3。

dist/theater.js 按需载入本地 Three.js r128、共享舞台和当前专辑所需的模型代码。使用当前语句的序号和句内时间控制 120 个画面提示，跳句时直接重建目标姿势。纯听和页面隐藏时暂停绘制。Android 7 及以下、低配置设备、未支持的故事和 WebGL 失败时使用 Canvas。动画设置随本机档案保存。三维素材在代码中生成，不需要外部请求。Three.js 按 MIT 许可分发，见 dist/theater/THREE-LICENSE.txt。

## 第 18 至 21 版 · 一起听，分开记

- 第 18 版在“播放设置”增加今日陪听搭配，按集数尝试以 5/3/2、7/2/1 或 3/3/4 安排听完的故事、熟悉系列的新集、新系列。优先考虑年龄、难度、收藏和到期词。比例是产品选项，遇到短列表、可用语音和历史不足会调整。美音按本地音质标记和角色选择，按段落与语气安排停顿。
- 第 19 版为动物增加眨眼、目光和步态，人物能回应对话。小狗豆豆会钻进毯子，把摇动的尾巴留在外面。沿用分层 Canvas 和图标。旧电视以每秒 6 帧绘制，支持方向键、选中、返回、媒体键和翻页。
- 第 20 版新增 39 张专辑、332 集，包括四套原创短篇与公版选读。《绿山墙的安妮》接到第三十八章，随后可听《埃文利的安妮》选段。来源和改编范围见 [亲子](tools/listen/season21/0.md)、[幼儿](tools/listen/season21/1.md)、[儿童](tools/listen/season21/2.md)、[青少年](tools/listen/season21/3.md)。同目录下的 0zz 至 3zz 是原创。部分经典保留年代用语、方言和英式拼写，由设备美音朗读。
- 第 21 版支持六个本机档案。旧数据保留在“小鹿”，切换档案会暂停播放并重新载入。点击动物名可查看报告。播放到结尾且本次累计达到估计内容长度的 65% 计一次。核心词按实际播放覆盖重点句的 75% 记录，不追溯旧进度。数据保存在当前浏览器，清除站点数据会丢失档案。

按年龄顺序，去掉同组相同英文字幕行后，精选时长约 20 小时 05 分、20 小时 48 分、21 小时 27 分、20 小时 45 分。录音采用音轨时间，其余按文本估算。此处为素材总量，无每日必听要求。

## 第 17 版 · 分龄故事和经典续篇

新增 37 个专辑、244 集。四组都有新的低难度故事，覆盖照顾玩具、创作与合作、修理、校园舞台和运动等情境。点“听专辑”先浏览当前年龄段，点“切换年龄段”可查看其他组。专辑优先展示难度接近、设备能播放的内容。

主动从专辑开播时，《绿野仙踪》和《绿山墙的安妮》会按卷衔接。每个续篇也可单独进入，既有的睡前定时、“本集后停”和“只听一轮”仍生效。续篇适合已熟悉前情的孩子，自动推荐会先看上一卷是否听完。

新增经典取自美国公版转录。《绿野仙踪》承接第八章直到第二十四章结尾，简写较激烈的场面。《绿山墙的安妮》承接第七章至第十九章，简写了已过时的护理细节。保留其他主要情节，长章按情节分段，并配中文提示。预计时长为库容量，含设备朗读估算。

- [The Wonderful Wizard of Oz](https://www.gutenberg.org/ebooks/55)
- [Anne of Green Gables](https://www.gutenberg.org/ebooks/45)

## 第 16 版 · 五小时家庭精选

各年龄组选入约五小时的去重内容。这个时长是选材规模，包含按估算语速计算的系统朗读。家庭可按兴趣和难度选择专辑，或点“今日陪听”开始。第 16 版加入 26 个专辑、150 集，源文件位于 tools/listen/season16。

同一角色的短句以短段朗读，字幕尽量跟随系统发出的单词定位事件。没有提供定位的引擎使用时间估算。对话角色在支持的设备上使用两种本地美音。只有一个音色时，会尝试用不同音高区分。全程可纯听。中文用于概括段落，配合英文字幕和场景提示。

《绿野仙踪 · 黄砖路》使用 L. Frank Baum 原著第一至七章。《绿山墙的安妮 · 初到新家》使用 L. M. Montgomery 原著第二至六章，第二章在播放器中分为三集。保留英文原文，调整了排版，并为每段编写中文提示。两套均来自 Project Gutenberg 的美国公版转录。

- [The Wonderful Wizard of Oz](https://www.gutenberg.org/ebooks/55)
- [Anne of Green Gables](https://www.gutenberg.org/ebooks/45)

## 第 15 版 · 今日陪听

16 个新系列共 78 集，编号 642–719。英文台本和分段提示存放在 tools/listen/season 的 txt 与 zh 文件中。中文是段落大意。每段有独立跳转点，逐行切换英文字幕。运行 python tools/library/pack.py 生成播放器数据，运行 node tools/library/family_test.js 核验家庭精选的时长、去重和推荐范围。

今日陪听在本机按日期、年龄、难度、是否睡前和本地语音可用性保存队列。优先从听过的故事、到期复习词所在的故事和顺序未听集里选择。不会自动给词汇打分。6、10、15、20 分钟仅用于编排列表，保留完整故事，可由定时覆盖。

新系列只使用本地美音，四组按每分钟 95、110、130、140 词加每行 0.25 秒估算。播放使用设备基准语速的 0.58、0.66、0.78、0.84 倍。系统语音引擎的速度和清晰度不同。没有本地美音时，混合版和完整版仍可连听 148 条精选录音。

## 第 14 版 · 长故事第一批

首页点“长故事”，选系列，从上次听到的位置开始。点“章节”可跨集跳转。每部上下集使用高清美音，第三集为本地朗读番外。没有本地美音时，自动连播跳过番外。等级描述是自编选材提示。

正篇位于 tools/listen/long，纯文本番外位于 tools/listen/extra。package_stories.py 将番外标在 textOnly 中，按每分钟 105、125、145、155 词及每行 0.25 秒停顿估算时长。此估算仅供列表和画面参考，实际按系统事件切句。四组番外都不计入实测录音。各版都需要本地美音才能播放番外。

## 家庭陪听

- 首次使用从六集“小动物的一天”开始。109 张精选专辑可以跨组选择。“听点新的”只推荐本年龄组另一张精选专辑，从第一集播放。难度反馈会影响下次换专辑，不切断故事。专辑简介和难度描述按实际听力任务编写。起步、进阶和挑战是各组内的相对分档。
- 家庭播放只接受 dist/family.js 和 dist/studio.js 中编入专辑的内容。是否依赖画面单独判定。重新打开优先恢复最近的故事。旧版练习收藏和续听保留在“课程与练习”里。练习和陪听分开记录句子位置。练习里的难度反馈仍可立即选课。
- 点“精选”从本年龄组第一集开始，跨专辑去重，默认一轮后停止。已有的分钟定时优先。录音时长按原速去重，0–3 岁 34 分 52 秒，4–6 岁 36 分 18 秒，7–12 岁 39 分 07 秒，13–15 岁 44 分 57 秒。另有 476 集依赖本地美音的故事。
- 94 集新故事编号为 536–629，按 tools/listen/package_stories.py 的顺序追加。旧的 46 集精选另配新声，包含 18 段去掉引导语和复盘的完整对话。老课程的练习音轨和位置仍独立保存。新音轨与练习共用课文，按句映射复习位置。
- “常听”包含本机收藏，以及最多八条近期反复听完的课程。每次需播放至结尾且累计经过至少 65% 的音频，两次才入选。这个阈值只用于整理列表。重听不改变“听懂”的自评。记录只存在当前浏览器。
- 睡前可切换原速。定时可选“本集播完停止”。系统支持 Media Session 时，可用媒体控件播放、暂停和换集。电话中断后由用户恢复。锁屏和后台行为要在目标设备验证。
- 两个五集校园系列包含原有六段和四个完整新故事，编号 526–535。制作批次 4 使用原有分角色美音流程。发布前检查新旧字幕与录音时间轴、场景和人物一致性，抽听语气与衔接，特别留意日期与替换词。机器校验不能替代逐条审听。

## 播放

- 浏览器允许时自动播放。若浏览器限制播放，请按确定键。方向键选择，上一句和下一句按时间轴定位。每个年龄组分别记住最近课程，重新打开时尝试从最近一句开始。定位依赖浏览器和服务器的媒体跳转支持。
- 首屏读取目录和原先的短课数据。新增课文、时间轴、图标及 MP3 按课加载。播放器保留最近四课的新增文本。只听模式不会重绘画面。
- 原速通勤、1.12 倍运动、0.88 倍睡前。睡前模式默认听 20 分钟。“只听一轮”从当前课开头开始，每课播放一次。短时选项为 2、5、10 或 15 分钟，也可以选择 30 分钟。实际播放时间达到目标后在句尾暂停。
- 按年龄分起步、进阶、挑战。每组前三课用短篇热身。原有 102 课保留原有阶段以兼容小测与进度，阶段内按句长、词汇负担、美音每分钟词数、听力任务难度的相对排名加权排序，权重分别为 31%、25%、17%、27%。低龄找图练习排在对应认识课之后。具体数值见 tools/library/order.csv。智能选课根据难度反馈在前后三课内推荐，优先考虑未评价的内容。难度是估计值。未反馈时按顺序播放。进度和自评只保存在当前浏览器，不能作为正式能力测试。
- Three.js r128 在制作阶段生成原始课程素材。播放时由 Canvas 组合预制图片和简单动作。标准模式每秒最多约 12 帧，低配设备和旧安卓约 6 帧。睡前和减少动态效果模式只显示关键帧。未在真实老电视上测速。

## 电视操作

横屏时左侧 51% 固定展示场景，右侧可滚动。方向键移动焦点，确定键操作，播放区向下两次可到“课程与练习”。返回键先关闭菜单或小测，再从课程列表回到播放。支持浏览器转发的播放、暂停、上一首和下一首媒体键。部分电视会在系统层接管返回键。

布景与动作各用一层 Canvas。布景只在场景变化和窗口调整时重画。低配模式把画布长边限制为 420 像素，最多缓存 12 张图片，标准模式为 900 像素、32 张图片。若仍卡顿，可在播放设置里选择“画面 · 开”切到纯听。

在仓库根目录执行 `node tools/library/story_test.js` 检查逐句绘制和素材路径，执行 `python tools/library/browser_test.py` 在 Chromium 中检查遥控器焦点、布局、播放和小测。

## 练习方式

点阶段按钮从该阶段第一课开始。切换双语、英文或隐藏字幕可减少文字提示。每阶段有三题听力小测，使用本组音轨的片段，不计入原创时长。满分后可以进入下一阶段，答错可以跳转回听。成绩按阶段在设备上保留最高分。题目固定，选项随机排列，适合练习和复习，不能用于正式定级。

## 课程与时长

[研究和分龄建议](dist/guide.html)。低龄以亲子指认和动作为主，4–6 岁加入短故事与位置指令，7–12 岁加入四十个国家的地图旅行和校园推理题，13 岁以上有三十段情景对话与复盘。年龄只用于导航，不能据此推定 CEFR 等级。

下表按美音原速音频时间轴及系统朗读估算时长计算。每个年龄组内，英文句子忽略大小写、空格和标点后相同的，只保留第一次出现的时长。包含自然句间停顿。练习中刻意复用句型和词汇，时长不代表相同长度的自由对话。复习和循环次数不累加。

| 年龄 | 课数 | 分句 | 去重后句数 | 去重后时长 |
|---|---:|---:|---:|---:|
| 0–3 | 350 | 13661 | 13514 | 16:04:42 |
| 4–6 | 299 | 11980 | 11980 | 15:54:17 |
| 7–12 | 240 | 10605 | 10151 | 15:52:31 |
| 13–15 | 225 | 10288 | 10283 | 16:42:19 |

其中 424 课是组合式听辨训练。制作时在自然分句处合成并复用语音短语，每课编码为一条连续 MP3。整句去重保留更换物品、地点、金额和日期的句型变体，不代表等量独立故事。各组分别侧重动作指认、四句小情境、线索推理、双人协商。低龄组从简单手势过渡到多步指令，其他新增课程按句长和每秒词数分档，放在同阶段基础课之后。完整顺序和每课重点词见 [课程清单](tools/library/series.csv)。

“今日课”按本地日期在当前组和阶段轮换。每课的重点句实际播放累计达到 75% 后将单词加入复习表。按年龄组和单词去重，初次间隔一天，按时答对依次延长到 3、7、14、30 天，没听懂则回到一天。间隔是可迭代的练习安排。到期提醒不打断播放，复习片段复用原音频，不计入课程总时长。

## 家庭精选音频制作

在制作机上安装 FFmpeg、espeak-ng、NumPy 及 kokoro-onnx 0.6.1。从 [Kokoro ONNX v1.0](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) 取得 kokoro-v1.0.onnx 和 voices-v1.0.bin，在模型目录分别命名为 full.onnx 和 voices.bin。使用 [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) 的美国英语 af_heart 和 am_fenrir。儿童设备只读取预先制作的单声道 24 kHz、80 kbps MP3。

在已有课程目录的仓库根目录运行以下命令。修改声线、模型或语音处理时使用新的缓存目录。每集台本在 tools/listen/books，记录画面、英文和中文。词汇复习配对在 tools/listen/words.json 中指定目标词。

```sh
export KOKORO=/path/to/models STORY_CACHE=/tmp/momo-voice-cache
python tools/listen/render.py old
python tools/listen/render.py extra
python tools/listen/render.py tools/listen/books/*.txt tools/listen/long/*.txt
python tools/library/pack.py
python tools/listen/check_audio.py
node tools/listen/collections.js /tmp/momo-audio
```

最后一步把同组精选合并成一条 MP3，直接复制音频帧。集与集之间存在极短的编码填充，合并文件可能比时间轴多约两秒。空间受限的网页版本可用 fdkaac、FFmpeg 和 ffprobe 执行 `python tools/listen/web.py /tmp/momo-web`，目标应为空目录。此版本原样复制精选录音，424 条组合练习另用 HE-AAC，其他旧练习用 24 kbps MP3。只支持 MP3 的设备请用离线包。

## 维护

- 旧版 12 课保留原 ID 和进度。原始课程在 dist/lessons.js 和 dist/marks.js，新版制作使用 tools/library/voice.py 和 tools/render.py。
- 组合练习位于 tools/library/series。更换模型或发音参数时请使用新缓存目录，并在干净的输出目录制作。
- 原有扩展课程在 tools/library/data。文件名第一位是从零开始的年龄组编号，随后是组内序号。每句存动作、英文和中文。生成器 little.py、preschool.py、world.py、school.py 和 adult.py 使用本地素材编排。对源数据的修改应同时保留在对应生成器中。不要在已有课程中间插入新编号，否则会改变旧进度的索引。
- 制作端需要 Python、NumPy、Piper 1.9.1 和 FFmpeg。执行下列命令重新制作。播放端没有这些依赖。模型同目录需提供对应 .onnx.json。build.py 根据英文文本哈希跳过已有音频。更换音色或合成参数时请在新的输出目录重新制作。

```sh
python tools/library/build.py us /path/to/en_US-lessac-medium.onnx
python tools/library/voice.py us /path/to/en_US-lessac-medium.onnx /path/to/en_GB-vctk-medium.onnx
python tools/library/voice.py us /path/to/en_US-lessac-medium.onnx /path/to/en_GB-vctk-medium.onnx --extra
python tools/library/voice.py --join
for group in 0 1 2 3 4; do
  python -m tools.library.series.render "$group" /path/to/en_US-lessac-medium.onnx /path/to/en_GB-vctk-medium.onnx /tmp/momo-us-phrases
done
python tools/library/pack.py
node tools/library/spacing_test.js
node tools/library/family_test.js
python tools/library/checks.py
python tools/library/quality.py
python tools/validate.py
python tools/library/validate.py
python tools/library/browser_test.py
python tools/library/background_test.py
```

- pack.py 生成 catalog.js 和各课小脚本。它检查文本哈希、时间轴和去重后最低时长。validate.py 解码音频、核对实际时长和图片引用。浏览器测试需安装 Playwright 和 Chromium。新内容还应审听重音、连读、角色区分、口音和断句，并检查句意与图示是否相符。
- 图标来自 Twitter 和其他贡献者制作的 [Twemoji 14.0.2](https://github.com/twitter/twemoji/tree/v14.0.2)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。tools/library/icons.py 从发行包提取原 PNG，播放器缩放和组合使用。部分物品由自绘 Canvas 图形替代。

## 语音和许可

原创练习文本，合成语音未经母语者逐句校对。地区标签按训练说话人划分，不代表标准口音认证。

- 美音主讲由 Piper [Lessac medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/lessac/medium) 合成。
- 美音第二角色 p311 由 Piper [VCTK medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium) 合成。训练素材来自 Yamagishi, Junichi, Veaux, Christophe, & MacDonald, Kirsten (2019), [CSTR VCTK Corpus 0.92](https://doi.org/10.7488/ds/2645), University of Edinburgh, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本项目提供合成并转码的 MP3，未收录原始录音。
- Three.js MIT 授权见 tools/THREE-LICENSE.txt。

## 学习任务与离线包

[分龄练习建议](dist/guide.html)提供指认物品、听辨方位、提取数字和追踪变更的示例入口，对照剑桥英语公开题型和牛津词表。课程为自编，未按官方大纲逐课校准。词表级别只作为备课提示。

[基础课听力目标](tools/library/targets.csv)按固定课程 ID 记录所练任务、重点词、阶段、本课句序和另一场景的课程及句序。句序从 1 开始计数。牛津 3000/5000 栏只列相同拼写的候选等级，多义词可能有多个等级，未精确匹配的变形或专名保留空白。更新后运行 pack.py，校验两句出自不同课程且都含该词。练一练会直接定位原录音，返回后从原位置继续。

运行 `python tools/library/offline.py /tmp/momo-bundles` 生成 momoEn-US.zip。解压后打开 index.html。家庭精选在 dist/listen。原有前 12 节录音在 dist 根目录，其余旧录音在 dist/library/us，小测在 dist/checks。网页按需加载，播放设备无需安装语音模型。
