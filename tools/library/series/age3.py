"""Short US exchanges: request, constraint, decision, confirmation."""
from .base import *
sets="""改约课程 books 听清原来的上课时间和可选时段
book reading group 阅读小组
flower flower workshop 插花课
cup pottery class 陶艺课
ball soccer clinic 足球训练课
drum music lesson 音乐课
bike cycling lesson 骑行课
balloon design class 设计课
bowl cooking class 烹饪课
boat sailing course 帆船课
brush painting class 绘画课
leaf gardening workshop 园艺课
star astronomy club 天文社
I'm interested in the @.|Could I come on #?/我对@感兴趣，#能来吗？
The @ is full that day,|but we have space on %./那天的@满了，不过%还有位置。
Please put me down for %,|and send me the details for the @./那就帮我登记%，再发一下@的详情。
I'll email the @ schedule.|See you on %!/我会把@的时间表发到邮箱。%见！

失物领取 station 听懂失物的特征和保管地点
bag canvas bag 帆布包
hat wool hat 羊毛帽
scarf silk scarf 丝巾
coat raincoat 雨衣
book notebook 笔记本
clock pocket watch 怀表
bottle water bottle 水壶
shirt striped shirt 条纹衬衫
clock travel clock 旅行闹钟
basket picnic basket 野餐篮
shoe running shoe 跑鞋
mitten blue mitten 蓝手套
I left my @ behind.|Has anyone checked #?/我的@落下了。有人查过#吗？
We found a @|and sent it to %./我们找到了一个@，送到%去了。
If I go to % now,|can I pick up my @?/我现在去%，能拿回@吗？
Yes, just describe your @|to the person at %./可以，向%的工作人员描述一下你的@就行。

换货柜台 room 听清缺货原因和到货时间
lamp desk lamp 台灯
clock alarm clock 闹钟
chair folding chair 折叠椅
bag backpack 双肩包
hat sun hat 遮阳帽
table coffee table 茶几
kite racing kite 竞速风筝
coat winter coat 冬衣
doll cloth doll 布娃娃
cup coffee mug 咖啡杯
pan frying pan 平底锅
bed camping bed 折叠床
I'd like to exchange this @.|Could I get a replacement on #?/我想换这个@。#能拿到替换品吗？
That model of @ is sold out.|The next shipment arrives on %./那款@卖完了。下一批%到货。
I can wait until %.|Would you set a @ aside for me?/我可以等到%。能帮我留一个@吗？
Your replacement @ will be here.|Bring your receipt on %./替换的@会到店。%请带好收据。

出行问路 station 听清目的地、封闭路段和替代路线
train train station 火车站
plane airport terminal 航站楼
boat ferry terminal 渡轮码头
book public library 公共图书馆
flower flower market 花市
bus bus terminal 客运站
ball sports center 体育中心
tree city park 城市公园
cup coffee shop 咖啡店
fish aquarium 水族馆
clock clock tower 钟楼
bike bike shop 自行车店
I'm heading to the @.|Should I take #?/我要去@，该走#吗？
For the @, take a different route.|There's construction on #./去@得换条路。#在施工。
What if I take %?|Will that get me to the @?/走%怎么样？能到@吗？
Yes, the entrance to the @|is right at the end of %./能，@的入口就在%尽头。

志愿活动 park 根据活动安排判断集合地点
leaf garden cleanup 花园清扫
tree tree survey 树木调查
bird bird count 鸟类统计
shell beach cleanup 海滩清理
ball youth tournament 青少年比赛
book book drive 图书募集
apple food drive 食物募集
bike charity ride 公益骑行
dog dog walk 遛狗活动
flower flower show 花展
drum street concert 街头音乐会
kite kite festival 风筝节
I'm helping with the @.|Are we meeting at #?/我来帮忙办@。我们在#集合吗？
The @ team has moved.|We're meeting at % instead./@小组换地方了。现在改在%集合。
I'll meet you at %.|What should I bring for the @?/我去%找你们。参加@要带什么？
We've got supplies for the @.|Just sign in at %./@的物资都备好了，到%签到就行。

物品寄送 room 核对寄送物品和签收地址
bag package 包裹
book set of books 一套书
flower bouquet 花束
chair office chair 办公椅
lamp floor lamp 落地灯
basket gift basket 礼篮
shirt team shirt 队服
drum drum kit 套鼓
blanket wool blanket 羊毛毯
bottle thermos 保温瓶
brush paint set 绘画套装
coat jacket 夹克
I'm expecting a @.|Can you leave it at #?/我在等@。能放在#吗？
Someone needs to sign for the @.|Is anyone available at %?/这个@需要签收。%有人吗？
My colleague is at %.|Can she accept the @ for me?/我的同事在%。她能帮我收@吗？
Certainly, I'll deliver the @|to your colleague at %./当然可以，我会把@送给你在%的同事。

预订场地 cafe 分辨预订日期和备用安排
table group dinner 聚餐
cup coffee tasting 咖啡品鉴
apple cooking demo 厨艺展示
book poetry reading 诗歌朗读
drum band rehearsal 乐队排练
star award ceremony 颁奖礼
bear school play 校园剧
flower wedding reception 婚宴
balloon birthday party 生日会
tree family reunion 家庭聚会
clock planning meeting 筹备会
leaf nature talk 自然讲座
We need a room for a @.|Is the hall free on #?/我们办@需要场地。#大厅有空吗？
For a @, you'll need the larger room.|It's available on %./办@需要大房间。%有空。
Let's reserve it for %.|Can we set up before the @?/就订%吧。我们能在@之前布置吗？
You can come in early on %.|We'll arrange chairs for the @./%可以提前进来。我们会给@摆好椅子。

归还器材 sea 听清借用物品和归还期限
bike mountain bike 山地车
boat rowing boat 划艇
ball basketball 篮球
bag hiking pack 登山包
chair beach chair 沙滩椅
towel beach towel 浴巾
scooter scooter 滑板车
lamp camping lantern 露营灯
hat safety helmet 安全头盔
table picnic table 野餐桌
blanket sleeping bag 睡袋
basket picnic basket 野餐篮
I'm renting a @.|Could I keep it until %?/我想租@，能租到%吗？
Someone else booked the @.|We need it back on #./别人也订了@。我们得在#收回。
If I return it on #,|will I get my deposit back for the @?/如果#归还，我能拿回@的押金吗？
Yes, once we've checked the @,|we can refund you on #./可以，检查完@后，我们#就能退款。"""
days='Monday Tuesday Wednesday Thursday Friday Saturday'.split()
daycn='一二三四五六'
points=['the front desk','the information booth','the east gate','the main office','the ticket counter','the visitor center','the side entrance','the reception desk','the west gate','the security desk','the north entrance','the hotel lobby']
places='前台 咨询处 东门 总办公室 售票处 游客中心 侧门 接待处 西门 保安台 北门 酒店大堂'.split()
roads='Oak Lake Maple Hill Market Church Pine River Cedar Park Green Main'.split()
roadcn='橡树 湖畔 枫树 山丘 市场 教堂 松树 河滨 雪松 公园 绿地 中心'.split()
def lessons():
 scripts=[]
 for group in sets.split('\n\n'):
  head,*content=group.splitlines()
  name,scene,aim=head.split()
  scripts.append((name,scene,aim,content[:12],content[12:]))
 for n in range(96):
  rows=[]
  for j in range(12):
   k=(n+3*j)%8
   topic,scene,goal,subjects,lines=scripts[k]
   a=(n//8+j*5)%12;b=(a*5+j)%12
   obj,en,cn=subjects[a].split(' ',1)[0],*subjects[a].split(' ',1)[1].rsplit(' ',1)
   obj={'phone':'bag','camera':'bird','box':'basket'}.get(obj,obj)
   m=(b+1+a%10)%12
   if k in [0,2,6,7]:
    half=['morning','afternoon'][b//6]
    hc=['上午','下午'][b//6]
    old=days[b%6]+' '+half;new=days[(b+1)%6]+' '+half
    first='周'+daycn[b%6]+hc;last='周'+daycn[(b+1)%6]+hc
    if b%6==5:new='next Monday '+half;last='下周一'+hc
   elif k==3:
    old,new=roads[b]+' Street',roads[m]+' Street';first,last=roadcn[b]+'街',roadcn[m]+'街'
   else:
    old,new=points[b],points[m];first,last=places[b],places[m]
   for r,s in enumerate(lines):
    text,zh=s.split('/')
    text=text.replace('@',en).replace('#',old).replace('%',new).replace('on next Monday','next Monday')
    text=re.sub(r'\ba ([aeiou])',r'an \1',text)
    zh=zh.replace('@',cn).replace('#',first).replace('%',last)
    rows.append(line(scene,obj,'clock','talk',text,zh,1+r%2))
  yield unit(scripts[n%8][0]+' · 情境'+str(n//8+1),scripts[n%8][2],rows[0][1].lower().split('|')[0].strip('.').split()[-1],rows)
