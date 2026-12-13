# 小耳朵英语 · momoEn

分龄英语播放器。直接用静态服务器托管 dist，或在仓库根目录运行 `python3 -m http.server 3000 --directory dist`。无需构建、后端或密钥。

- 四个年龄组，每组三课，每课十二句。lessons.js 的每一行包含动作、英语和中文，marks.js 按美、英、澳、印度英语记录每句起点和课末时间。仅请求当前课的 MP3。
- 浏览器允许时自动开始。方向键选择，确定键操作。通勤原速，运动 1.12 倍，睡前 0.88 倍并在 20 分钟后暂停。
- 智能选课采用本机在线逻辑模型。用户自评后按预测误差更新该年龄组能力值，优先推荐预计能听懂约七成的课，并降低刚听过课的优先级。没有反馈时按顺序播放。进度按实际播放时间和自评记录，不能作为正式能力测试。清除站点数据会清空进度。
- Three.js r128 在制作阶段生成复用素材。播放时按音频进度在 Canvas 组合画面，标准模式 12 帧/秒，旧 Android 和低配设备 6 帧/秒。睡前和减少动态效果模式只更新关键帧，纯听模式不重绘。

## 语音和许可

原创练习文本，合成语音未经母语者逐句校对。地区标签按训练说话人划分，不代表标准口音认证。

- 美音由 Piper [Lessac medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/lessac/medium) 合成。
- 英音 p225、澳音 p374、印度英语 p248 由 Piper [VCTK medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium) 合成。训练素材来自 Yamagishi, Junichi, Veaux, Christophe, & MacDonald, Kirsten (2019), [CSTR VCTK Corpus 0.92](https://doi.org/10.7488/ds/2645), University of Edinburgh, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本项目提供合成并转码的 MP3，未收录原始录音。
- Three.js MIT 授权见 tools/THREE-LICENSE.txt。

## 练习时长和证据

[研究和分龄建议](dist/guide.html)。选“只听一轮”从本组第一课开始，播完三课停止。定时复听以实际播放时长计，目标为 2、5、10、15 分钟，均为产品选项。每组只有 36 句，口音切换不增加文本量。

| 年龄 | 美音 | 英音 | 澳音 | 印度英语 |
|---|---:|---:|---:|---:|
| 0–3 | 56 秒 | 69 秒 | 75 秒 | 73 秒 |
| 4–6 | 60 秒 | 70 秒 | 76 秒 | 76 秒 |
| 7–12 | 69 秒 | 77 秒 | 85 秒 | 82 秒 |
| 13+ | 76 秒 | 84 秒 | 91 秒 | 90 秒 |

## 新课制作与验收

1. 先确定一个可以观察的听力任务，例如听懂左右方位并画对路线。低龄以动作回应为主，逐渐过渡到顺序、关键信息和复述。年龄只做导航，不能由年龄推定 CEFR 等级。
2. 在对应主题中撰写有情境的英文和中文，为每句指定 story.js 中的动作。优先复用既有道具，留出问题后的回应时间。对话需复核表达、指代、语气和难度。
3. 修改模型后在安装了 Chromium 和 Playwright 的制作机运行 `python tools/render.py`。音频使用 Piper 1.9.1、NumPy 和 FFmpeg，在根目录运行 `python tools/produce.py /path/to/lessac.onnx /path/to/vctk.onnx`，模型旁需有对应 .onnx.json。会重写所有 MP3 和时间轴。音频按能量裁去冗余静音，保留辅音边缘，追加 0.24–0.46 秒间隔，问句多留 0.08 秒，课末留 0.58 秒。
4. 运行 `python tools/validate.py` 校验 48 条音轨、576 条句子时间及解码时长。发布前另做人工听审，核对连读、重音、断句、漏词和口音自然度，逐句检查动作是否能帮助理解。技术校验无法证明语音地道。真人审听和实机电视测试应单独记录。
5. 复习时隔天再做同一任务，记录能否独立完成。报告分别列出原创课时、复听时间和自评，避免把播放时间换算为水平证书。
