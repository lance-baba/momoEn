# 小耳朵英语 · momoEn

四个年龄段共 102 课。每课提供美音、英音、澳音、印度英语四条预先合成的录音，共 408 条。使用静态服务器托管 dist，或把整个 dist 复制到设备上，在支持本地文件的浏览器中打开 index.html。无需构建、账号或密钥。

## 播放

- 浏览器允许时自动播放。若浏览器限制播放，请按确定键。方向键选择，上一句和下一句按时间轴定位。每个年龄组分别记住最近课程，重新打开时尝试从最近一句开始。定位依赖浏览器和服务器的媒体跳转支持。
- 首屏读取目录和原先的短课数据。新增课文、时间轴、图标及 MP3 按课加载。播放器保留最近四课的新增文本。只听模式不会重绘画面。
- 原速通勤、1.12 倍运动、0.88 倍睡前。睡前模式默认听 20 分钟。“只听一轮”从当前课开头开始，每课播放一次。短时选项为 2、5、10 或 15 分钟，也可以选择 30 分钟。实际播放时间达到目标后在句尾暂停。
- 按年龄分起步、进阶、挑战。每组前三课用短篇热身。其余课程按组内句长、词汇负担、四口音原速每分钟词数中位数、听力任务难度的相对排名加权排序，权重分别为 31%、25%、17%、27%。低龄找图练习排在对应认识课之后。具体数值见 tools/library/order.csv。智能选课根据难度反馈在前后三课内推荐，优先考虑未评价的内容。难度是估计值。未反馈时按顺序播放。进度和自评只保存在当前浏览器，不能作为正式能力测试。
- Three.js r128 在制作阶段生成原始课程素材。播放时由 Canvas 组合预制图片和简单动作。标准模式每秒最多约 12 帧，低配设备和旧安卓约 6 帧。睡前和减少动态效果模式只显示关键帧。未在真实老电视上测速。

## 电视操作

横屏时左侧 51% 固定展示场景，右侧可滚动。方向键移动焦点，确定键操作，播放区向下两次可到“选课”。返回键先关闭菜单或小测，再从课程列表回到播放。支持浏览器转发的播放、暂停、上一首和下一首媒体键。部分电视会在系统层接管返回键。

布景与动作各用一层 Canvas。布景只在场景变化和窗口调整时重画。低配模式把画布长边限制为 420 像素，最多缓存 12 张图片，标准模式为 900 像素、32 张图片。若仍卡顿，可选择“画面 · 开”切到纯听。

在仓库根目录执行 `node tools/library/story_test.js` 检查逐句绘制和素材路径，执行 `python tools/library/browser_test.py` 在 Chromium 中检查遥控器焦点、布局、播放和小测。

## 练习方式

点阶段按钮从该阶段第一课开始。切换双语、英文或隐藏字幕可减少文字提示。每阶段有三题听力小测，使用本组音轨的片段，不计入原创时长。满分后可以进入下一阶段，答错可以跳转回听。成绩按阶段在设备上保留最高分。题目固定，选项随机排列，适合练习和复习，不能用于正式定级。

## 课程与时长

[研究和分龄建议](dist/guide.html)。低龄以亲子指认和动作为主，4–6 岁加入短故事与位置指令，7–12 岁加入四十个国家的地图旅行和校园推理题，13 岁以上有三十段情景对话与复盘。年龄只用于导航，不能据此推定 CEFR 等级。

下表按单口音原速音频时间轴计算。每个年龄组中英文句子忽略大小写、空格和标点后相同的，只保留第一次出现的时长。包含自然句间停顿。练习中刻意复用句型和词汇，时长不代表相同长度的自由对话。不同口音和循环次数不累加。

| 年龄 | 课数 | 分句 | 去重后句数 | 美音 | 英音 | 澳音 | 印度英语 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 0–3 | 23 | 1136 | 1127 | 35:56 | 43:04 | 46:10 | 45:04 |
| 4–6 | 23 | 896 | 896 | 33:37 | 37:21 | 40:49 | 40:28 |
| 7–12 | 23 | 746 | 746 | 35:07 | 37:38 | 40:23 | 40:47 |
| 13+ | 33 | 728 | 723 | 37:35 | 39:52 | 41:21 | 41:29 |

## 维护

- 旧版 12 课保留原 ID 和进度。原始课程在 dist/lessons.js 和 dist/marks.js，新版制作使用 tools/library/voice.py 和 tools/render.py。
- 新增课程在 tools/library/data。文件名第一位是从零开始的年龄组编号，随后是组内序号。每句存动作、英文和中文。生成器 little.py、preschool.py、world.py、school.py 和 adult.py 使用本地素材编排。对源数据的修改应同时保留在对应生成器中。不要在已有课程中间插入新编号，否则会改变旧进度的索引。
- 制作端需要 Python、NumPy、Piper 1.9.1 和 FFmpeg。执行下列命令重新制作。播放端没有这些依赖。模型同目录需提供对应 .onnx.json。build.py 根据英文文本哈希跳过已有音频。更换音色或合成参数时请在新的输出目录重新制作。

```sh
python tools/library/build.py us /path/to/en_US-lessac-medium.onnx
for voice in p225 p374 p248; do
  python tools/library/build.py "$voice" /path/to/en_GB-vctk-medium.onnx
done
for voice in us p225 p374 p248; do
  python tools/library/voice.py "$voice" /path/to/en_US-lessac-medium.onnx /path/to/en_GB-vctk-medium.onnx
  python tools/library/voice.py "$voice" /path/to/en_US-lessac-medium.onnx /path/to/en_GB-vctk-medium.onnx --extra
done
python tools/library/voice.py --join
python tools/library/pack.py
python tools/library/checks.py
python tools/library/quality.py
python tools/validate.py
python tools/library/validate.py
python tools/library/browser_test.py
```

- pack.py 生成 catalog.js 和各课小脚本。它检查文本哈希、时间轴和去重后最低时长。validate.py 解码音频、核对实际时长和图片引用。浏览器测试需安装 Playwright 和 Chromium。新内容还应审听重音、连读、角色区分、口音和断句，并检查句意与图示是否相符。
- 图标来自 Twitter 和其他贡献者制作的 [Twemoji 14.0.2](https://github.com/twitter/twemoji/tree/v14.0.2)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。tools/library/icons.py 从发行包提取原 PNG，播放器缩放和组合使用。部分物品由自绘 Canvas 图形替代。

## 语音和许可

原创练习文本，合成语音未经母语者逐句校对。地区标签按训练说话人划分，不代表标准口音认证。

- 美音主讲由 Piper [Lessac medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/lessac/medium) 合成。
- 美音第二角色 p311、英音 p225 和 p226、澳音 p374 和 p326、印度英语 p248 和 p251 由 Piper [VCTK medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium) 合成。训练素材来自 Yamagishi, Junichi, Veaux, Christophe, & MacDonald, Kirsten (2019), [CSTR VCTK Corpus 0.92](https://doi.org/10.7488/ds/2645), University of Edinburgh, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本项目提供合成并转码的 MP3，未收录原始录音。
- Three.js MIT 授权见 tools/THREE-LICENSE.txt。

## 学习任务与离线包

[分龄练习建议](dist/guide.html)提供指认物品、听辨方位、提取数字和追踪变更的示例入口，对照剑桥英语公开题型和牛津词表。课程为自编，未按官方大纲逐课校准。词表级别只作为备课提示。

运行 `python tools/library/offline.py /tmp/momo-bundles` 生成完整包和四个单口音包。单口音包保留该口音的 102 节课和 36 道听力题，原样打包 MP3，锁定播放器口音。解压后打开 index.html。前 12 节美音在 dist 根目录，其他口音在 p225、p374、p248。其余课程在 dist/library 下对应口音目录（美音为 us），小测在 dist/checks。网页按所选课程和口音加载，播放设备无需安装语音模型。
