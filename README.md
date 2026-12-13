# 小耳朵英语 · momoEn

分龄英语播放器。直接用静态服务器托管 dist，或在仓库根目录运行 `python3 -m http.server 3000 --directory dist`。无需构建、后端或密钥。

- 四个年龄组，每组三课，每课三句。课程和美音时间轴在 lessons.js，其他音轨的句子起点在 marks.js。仅请求当前课的 MP3。
- 浏览器允许时自动开始。方向键选择，确定键操作。通勤原速，运动 1.12 倍，睡前 0.88 倍并在 20 分钟后暂停。
- 智能选课采用本机在线逻辑模型。用户自评后按预测误差更新该年龄组能力值，优先推荐预计能听懂约七成的课，并降低刚听过课的优先级。没有反馈时按顺序播放。进度按实际播放时间和自评记录，不能作为正式能力测试。清除站点数据会清空进度。
- Three.js r128 根据课号绘制静态场景，换课才重新渲染。低配、旧 Android 或 WebGL 不可用时保留 SVG 插图。可以关闭画面。

## 语音和许可

原创练习文本，合成语音未经母语者逐句校对。地区标签按训练说话人划分，不代表标准口音认证。

- 美音由 Piper [Lessac medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/lessac/medium) 合成。
- 英音 p225、澳音 p374、印度英语 p248 由 Piper [VCTK medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium) 合成。训练素材来自 Yamagishi, Junichi, Veaux, Christophe, & MacDonald, Kirsten (2019), [CSTR VCTK Corpus 0.92](https://doi.org/10.7488/ds/2645), University of Edinburgh, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本项目提供合成并转码的 MP3，未收录原始录音。
- Three.js MIT 授权见 dist/THREE-LICENSE.txt。
