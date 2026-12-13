# 小耳朵英语 · momoEn

四个年龄段共 102 课。每课提供美音、英音、澳音、印度英语四条预先合成的录音，共 408 条。使用静态服务器托管 dist，或把整个 dist 复制到设备上，在支持本地文件的浏览器中打开 index.html。无需构建、账号或密钥。

## 播放

- 浏览器允许时自动播放。若浏览器限制播放，请按确定键。方向键选择，上一句和下一句按时间轴定位。每个年龄组分别记住最近课程，重新打开时尝试从最近一句开始。定位依赖浏览器和服务器的媒体跳转支持。
- 首屏读取目录和原先的短课数据。新增课文、时间轴、图标及 MP3 按课加载。播放器保留最近四课的新增文本。只听模式不会重绘画面。
- 原速通勤、1.12 倍运动、0.88 倍睡前。睡前模式默认听 20 分钟。“只听一轮”从当前课开头开始，每课播放一次。短时选项为 2、5、10 或 15 分钟，也可以选择 30 分钟。实际播放时间达到目标后在句尾暂停。
- 智能选课使用本机在线逻辑模型，根据用户对难度的反馈在同一年龄组内推荐课程。难度是估计值。未反馈时按顺序播放。进度和自评只保存在当前浏览器，不能作为正式能力测试。
- Three.js r128 在制作阶段生成原始课程素材。播放时由 Canvas 组合预制图片和简单动作。标准模式每秒最多约 12 帧，低配设备和旧安卓约 6 帧。睡前和减少动态效果模式只显示关键帧。未在真实老电视上测速。

## 课程与时长

[研究和分龄建议](dist/guide.html)。低龄以亲子指认和动作为主，4–6 岁加入短故事与位置指令，7–12 岁加入四十个国家的地图旅行和校园推理题，13 岁以上有三十段情景对话与复盘。年龄只用于导航，不能据此推定 CEFR 等级。

下表按单口音原速音频时间轴计算。每个年龄组中英文句子忽略大小写、空格和标点后相同的，只保留第一次出现的时长。包含自然句间停顿。练习中刻意复用句型和词汇，时长不代表相同长度的自由对话。不同口音和循环次数不累加。

| 年龄 | 课数 | 分句 | 去重后句数 | 美音 | 英音 | 澳音 | 印度英语 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 0–3 | 23 | 1136 | 1127 | 35:58 | 43:04 | 46:11 | 45:07 |
| 4–6 | 23 | 896 | 896 | 34:03 | 37:52 | 41:25 | 41:00 |
| 7–12 | 23 | 746 | 746 | 35:22 | 37:54 | 40:44 | 41:06 |
| 13+ | 33 | 728 | 723 | 37:27 | 39:31 | 42:36 | 42:56 |

## 维护

- 旧版 12 课保留原 ID 和进度。原始课程在 dist/lessons.js 和 dist/marks.js，分别由 tools/produce.py 和 tools/render.py 支持音频和图形制作。
- 新增课程在 tools/library/data。文件名第一位是从零开始的年龄组编号，随后是组内序号。每句存动作、英文和中文。生成器 little.py、preschool.py、world.py、school.py 和 adult.py 使用本地素材编排。对源数据的修改应同时保留在对应生成器中。不要在已有课程中间插入新编号，否则会改变旧进度的索引。
- 制作端需要 Python、NumPy、Piper 1.9.1 和 FFmpeg。执行下列命令重新制作。播放端没有这些依赖。模型同目录需提供对应 .onnx.json。build.py 根据英文文本哈希跳过已有音频。更换音色或合成参数时请在新的输出目录重新制作。

```sh
python tools/library/build.py us /path/to/en_US-lessac-medium.onnx
for voice in p225 p374 p248; do
  python tools/library/build.py "$voice" /path/to/en_GB-vctk-medium.onnx
done
python tools/library/pack.py
python tools/validate.py
python tools/library/validate.py
python tools/library/browser_test.py
```

- pack.py 生成 catalog.js 和各课小脚本。它检查文本哈希、时间轴和去重后最低时长。validate.py 解码音频、核对实际时长和图片引用。浏览器测试需安装 Playwright 和 Chromium。新内容还应审听重音、连读、角色区分、口音和断句，并检查句意与图示是否相符。
- 图标来自 Twitter 和其他贡献者制作的 [Twemoji 14.0.2](https://github.com/twitter/twemoji/tree/v14.0.2)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。tools/library/icons.py 从发行包提取原 PNG，播放器缩放和组合使用。部分物品由自绘 Canvas 图形替代。

## 语音和许可

原创练习文本，合成语音未经母语者逐句校对。地区标签按训练说话人划分，不代表标准口音认证。

- 美音由 Piper [Lessac medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/lessac/medium) 合成。
- 英音 p225、澳音 p374、印度英语 p248 由 Piper [VCTK medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium) 合成。训练素材来自 Yamagishi, Junichi, Veaux, Christophe, & MacDonald, Kirsten (2019), [CSTR VCTK Corpus 0.92](https://doi.org/10.7488/ds/2645), University of Edinburgh, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本项目提供合成并转码的 MP3，未收录原始录音。
- Three.js MIT 授权见 tools/THREE-LICENSE.txt。
