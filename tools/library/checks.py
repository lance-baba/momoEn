"""Three short listening checks per stage, from existing lines. Exclude these from course duration."""
from pathlib import Path
import json,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
from roles import PARTNER
items="""0 2 2|小兔要做什么？|睁开眼睛|拍拍手|睡觉
1 1 1|听到的是哪个动作？|拍手|点脚尖|转圈
2 1 1|天上升起了什么？|月亮|风筝|气球
14 2 2|要把球怎么样？|滚过来|踢走|藏好
12 5 5|要指哪个小动物？|小猫|小鸭|小狗
15 3 4|帽子往哪边移？|左边|右边|上面
22 3 3|听到了哪两个动物？|小兔和绵羊|小猫和小狗|小鸭和小鸟
25 3 3|该指哪一样？|围巾|鞋子|帽子
26 2 2|指的是哪一个？|蜜蜂|蘑菇|小树
3 1 6|最开始，小猫躲在哪里？|鞋子里|床底下|窗边
4 2 4|第二个人有什么果汁？|橙汁|苹果汁|葡萄汁
5 1 2|出门要穿什么？|雨靴|凉鞋|拖鞋
40 3 6|第一个影子是什么？|柠檬|草莓|小狗
38 5 7|毯子落在哪里？|枕头旁|椅子下|树枝上
42 3 5|谁把小船藏起来了？|奶牛|小狗|小兔
45 2 2|中间是什么？|小鸟|小猫|轮船
47 3 3|看到船要举几只手？|两只|一只|不用举手
37 5 5|要找火箭旁边的什么？|小风车|小花|大娃娃
6 1 3|借的东西什么时候还？|下课后|明天|放假后
7 1 3|图书馆在哪一边？|左边|右边|正后方
52 1 3|旅程提到哪座首都？|东京|首尔|河内
55 1 3|本最后记得去过哪里？|音乐室|前台|操场
53 1 3|买完苹果还剩几枚硬币？|一枚|三枚|四枚
57 1 4|应该先从包里取出什么？|帽子|锅|勺子
65 1 4|数字旁边是什么图案？|彩虹|小猫|星星
67 1 4|马克斯星期几画的蝴蝶？|星期三|星期二|星期四
71 1 4|平均每人分到几张卡片？|两张|四张|一张
10 1 3|客人最后选了什么？|冰拿铁打包|热拿铁堂食|冰美式打包
72 7 8|现在该去哪个站台？|九号|六号|十二号
79 6 8|大码还有哪种颜色？|绿色|蓝色|白色
73 6 8|什么原因可能让箱子被移走？|肩带松开|箱子太重|轮子损坏
84 5 7|两班飞机之间预计有多久？|一小时四十分|四十分钟|两小时
78 7 10|最后提出几点开会？|十点半|十点|九点半
100 6 9|为什么改用共享文件夹？|大家能看同一版本|要压缩所有照片|不允许发邮件
96 4 8|改成预录的主要原因是什么？|对方当地是半夜|嘉宾周一在旅行|电台设备故障
92 4 9|新座位是什么安排？|同排隔过道|前后靠窗|机舱两端"""
dist=Path('dist')
out=dist/'checks'
out.mkdir(exist_ok=True)
def load(name):
 return json.loads((dist/name).read_text().split('=',1)[1])
base=load('lessons.js')
tracks=load('marks.js')
library=sorted(Path('tools/library/data').glob('*.json'))
rows=[];jobs=[]
for j,item in enumerate(items.splitlines()):
 meta,q,*answers=item.split('|')
 k,first,last=map(int,meta.split())
 src=library[k-12] if k>=12 else None
 lesson=json.loads(src.read_text()) if src else base[k]
 assert 1<=first<=last<len(lesson) and len(set(answers))==3
 rows.append([q,answers,' '.join(r[1] for r in lesson[first:last+1]),k])
 for lang,voice in enumerate(PARTNER):
  if src:
   path=dist/'library'/voice/(src.stem+'.mp3')
   times=json.loads(path.with_suffix('.json').read_text())[1]
  else:
   path=(dist if lang==0 else dist/voice)/f'{k}.mp3'
   times=tracks[lang][k]
  jobs.append((path,times[first-1],times[last],out/f'{j}-{lang}.mp3'))
def extract(job):
 path,start,end,target=job
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(path),'-ss',str(start),'-t',str(end-start),'-b:a','56k',str(target)],check=True)
 assert target.stat().st_size>2000
if '--text' not in sys.argv:
 with ThreadPoolExecutor(2) as pool:list(pool.map(extract,jobs))
(out/'items.js').write_text('var questions='+json.dumps(rows,ensure_ascii=False))
