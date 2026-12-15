from common import save
from little import words,classifiers
# Stories use a rotating cast and different picture cards. Each trip has a different problem.
groups=[[r.split('|')[:2] for r in g.splitlines()[1:]] for g in words.split('\n\n')]
cast=groups[0]
plots="""谁在敲门
A|Little A hears a knock.|甲听到敲门声。
A|Who's at the door so early?|这么早，谁在门口呀？
B|It's B, carrying a big box.|原来是乙抱着一个大盒子。
B|Can you help me open this box?|你能帮我打开这个盒子吗？
AB|A pulls on the lid. B gives it a push.|甲拉住盖子，乙帮忙推了一把。
X|Out pops a X!|一个丙蹦出来了！
AX|The X bounces right past B!|丙从乙身边蹦了过去！
Y|Wait. Something rattles inside the box.|等等，盒子里还有东西在响。
BY|B reaches in and pulls out a toy Y.|乙伸手掏出一列玩具火车。
XY|The Y needs a passenger, says A.|甲说，小火车还缺个乘客呢。
X|How about our bouncy X?|让这颗蹦蹦跳跳的球来坐，怎么样？
AB|All aboard! Next stop, the big box!|上车喽！下一站，大盒子！

树下捉迷藏
AB|A and B play hide and seek.|甲和乙玩捉迷藏。
A|A covers both eyes and counts to five.|甲蒙住双眼数到五。
B|B runs off to hide.|乙跑去躲起来。
X|Something red is sticking out from under the tree.|树下露出一小截红色的东西。
AX|A looks behind the tree.|甲往树后看了看。
A|It's just a red X!|原来只是一只红袜子！
Y|Then a green Y starts to wiggle.|这时，一件绿色的外套动了起来。
AY|A tiptoes over to the Y.|甲踮着脚走到外套旁边。
B|A tiny giggle gives B away.|一声轻笑让乙露了馅。
AB|Found you, B!|找到你了，乙！
B|Now it's B's turn to count.|现在轮到乙来数数。
A|Where will A hide this time?|这次甲会躲在哪里呢？

神奇画笔
A|A gets a new paintbrush.|甲得到一支新画笔。
X|First, A paints a X.|甲先画了一个丙。
AX|One last dab of blue.|最后点上一点蓝色。
X|Pop! The X jumps off the page!|啵！丙从纸上跳了出来！
B|B catches it just in time.|乙刚好接住了它。
BY|Can you paint a Y, too?|还能画一口锅吗？
A|A dips the brush in yellow paint.|甲把画笔蘸进黄色颜料里。
Y|Here comes a bright yellow Y.|一个亮黄色的丁出现了。
BY|B taps the Y. Clang!|乙敲敲锅。当！
XY|The X jumps. The Y jumps, too!|碗跳了起来，锅也跟着跳！
AB|Now A and B are dancing!|甲和乙也跳起舞来！
A|One more dab of blue. Pop!|再点一点蓝色。啵！

野餐布飞走了
A|A packs a picnic for two.|甲准备了两人份的野餐。
B|B spreads a blanket on the grass.|乙在草地上铺开毯子。
AB|A gust of wind lifts the blanket.|一阵风把毯子吹起来了。
A|Catch that blanket, A!|甲，快抓住毯子！
X|It sails right over a X.|它从丙上方飞了过去。
BX|B runs around the X.|乙绕着丙跑。
Y|Down it comes, right beside a pillow.|它落下来了，就在野餐用的靠枕旁边。
AY|A picks it up by one corner.|甲捏住一角把它捡起来。
B|B takes the other end.|乙拉住另一端。
AB|This time they sit on the corners.|这次它们坐在毯子的角上。
AB|The wind blows, but the blanket stays put.|风又吹了，毯子却没动。
B|Hold on to your lunch, says B.|乙说，可得拿稳午饭呀！

猜影子
B|B has a flashlight and a white sheet.|乙带来了手电筒和白床单。
A|A sits down to watch the show.|甲坐下来看表演。
X|A shadow moves across the sheet.|一个影子从床单上滑过。
AX|Could that be a X?|那会是丙吗？
B|B brings the light a little closer.|乙把灯移近一点。
X|Yes, it's the shadow of a X!|对，那是丙的影子！
Y|Another shape appears up high.|高处又出现了一个形状。
AY|A thinks it looks like a Y.|甲觉得它看起来像丁。
BY|B holds up the Y for everyone to see.|乙举起丁给大家看。
AB|Now A wants to make a shadow too.|现在甲也想做一个影子。
A|A steps in front of the light.|甲走到灯光前。
B|I know that shadow, laughs B.|乙笑着说，我认识那个影子。

生日惊喜
B|Today is B's birthday.|今天是乙的生日。
A|A has a surprise ready.|甲准备了一个惊喜。
X|There's a ribbon around a toy X.|一艘玩具船上系着丝带。
AX|A hides the X behind the sofa.|甲把船藏在沙发后面。
AX|A leaves the end of the ribbon on the floor.|甲把丝带的一头留在地板上。
BY|B follows a different ribbon and finds a Y.|乙顺着另一条丝带，找到一个洋娃娃。
B|Wait. What's that under the sofa?|等等，沙发底下是什么？
BX|B gives the ribbon a tug.|乙轻轻一拉丝带。
X|Out comes the little X!|小船滑出来了！
A|Happy birthday, B!|乙，生日快乐！
AB|B gives A a big hug.|乙紧紧抱住甲。
XY|Guess who's riding in the X now. The Y!|猜猜谁坐上了小船？是洋娃娃！

小小摄影师
A|A wants to take a funny photo.|甲想拍一张有趣的照片。
B|B stands as still as a statue.|乙像雕像一样站着不动。
X|Let's put a X in the picture.|我们把丙放进画面里吧。
BX|B stands on the left of the X.|乙站在丙的左边。
Y|Can we fit a Y in too?|我们还能放下丁吗？
BY|B moves over to make room.|乙挪了挪，腾出位置。
A|A takes three steps back.|甲往后退了三步。
XY|Now both the X and the Y fit.|现在丙和丁都装得下了。
B|Just then, B lets out a sneeze.|就在这时，乙打了个喷嚏。
A|Click goes the camera!|相机咔嚓响了一下！
AB|A shows B the funny face in the photo.|甲给乙看照片里的鬼脸。
AB|They laugh until their tummies hurt.|它们笑得肚子都疼了。

搭一座桥
AB|A and B are having tea by the stream.|甲和乙在小溪边喝茶。
X|The wind blows the X across the stream!|一阵风把杯盖吹到了对岸！
Y|B holds on tight to the cup.|乙紧紧抓住杯子。
A|My new shoes! says A. I can't get them wet.|甲说，我的新鞋可不能弄湿呀！
B|B finds a long, flat piece of wood.|乙找到了一块又长又平的木板。
AB|Together they make a bridge.|它们一起搭了一座桥。
A|A crosses slowly, one step at a time.|甲一步一步慢慢走过去。
AX|A picks up the X. Not a drop on those shoes!|甲捡起杯盖。鞋上一滴水都没有！
B|Here comes B with the cup.|乙端着杯子过来了。
BX|One more step. Easy does it.|还差一步。慢慢来。
XY|Click! The X fits right back on the cup.|咔嗒！杯盖又盖回了杯子上。
AB|They carry the tea back across the bridge. No spills!|它们端着茶过了桥，一滴也没洒！

睡前的声音
A|A is almost asleep.|甲快睡着了。
B|B is reading by the window.|乙在窗边看书。
X|Something taps against the glass.|有什么东西在轻敲玻璃。
AX|A dreams of a X tapping on the window.|梦里，有把刷子在敲窗户。
Y|Now there's a rumble across the floor.|接着，地板上传来一阵滚动声。
AY|a round Y rolls by, ticking all the way.|一只圆钟滴答滴答地滚了过去。
B|B looks down. It's a little red ball!|乙低头一看，原来是那个小红球。
B|Tap, tap. Raindrops patter on the window.|嗒，嗒。雨点轻轻打在窗上。
A|A opens one sleepy eye.|甲睡眼惺忪地睁开一只眼。
AB|It's just the rain, B whispers. You're safe.|乙轻声说，只是下雨啦，别怕。
XY|Good night, X. Good night, Y.|晚安，丙。晚安，丁。
A|A drifts back to sleep.|甲又睡着了。

开一家小店
A|A opens a tiny shop.|甲开了一家小店。
X|A X goes on the top shelf.|丙放在最上层。
Y|A Y goes on the bottom shelf.|丁放在最下层。
B|B is the first customer today.|乙是今天的第一位顾客。
BX|How much is the X up there?|上面的丙多少钱？
A|Just two buttons, says A.|甲说，只要两颗纽扣。
BY|And how much for the Y down here?|下面的丁多少钱呢？
A|That one costs three buttons.|那一个要三颗纽扣。
B|B finds two buttons in a pocket.|乙从口袋里掏出两颗纽扣。
XY|One, two. Just enough for the X!|一、二。正好够买菠萝！
BX|B holds it out. Want half, A?|乙把菠萝递过去。甲，分你一半好吗？
AB|A flips the sign. Out to lunch!|甲把招牌一翻。吃午饭去啦！"""
import re
def text(s,keys):
 for tag,(a,z),cn in zip('ABXY',keys,'甲乙丙丁'):
  noun=a.title() if tag in 'AB' else a
  s=re.sub(r'\ba '+tag+r'\b',('an ' if a[0] in 'aeiou' else 'a ')+tag,s)
  s=re.sub(r'\b'+tag+r'\b',noun,s).replace(cn,z)
 return s[0].upper()+s[1:]
# A is also the indefinite article in the scripts. Mark articles before substitution.
for j,plot in enumerate(plots.split('\n\n')):
 name,*parts=plot.splitlines()
 rows=[]
 for r in [j%5]:
  a=cast[(j+r*3)%10];b=cast[(j+r*3+1+j%7)%10]
  pool=groups[[2,3,5,8,1][r]]
  x,y=pool[j],pool[(j+3)%10]
  keys=[a,b,x,y]
  for n,line in enumerate(parts):
   pair,en,cn=line.split('|')
   en=re.sub('^A (?=gust|shadow|tiny giggle|second|X |Y )','a ',en)
   objects=[keys['ABXY'.index(q)][0] for q in pair]
   rows.append(['play:'+':'.join(objects)+':'+str(n%5),text(en,keys),classifiers(text(cn,keys),x[1],y[1])])
 save(1,j*2,name,rows)
# Listen, compare, and follow. Distinct sentence patterns within each challenge.
tasks="""Can you find the @ on the left?|你能找到左边的#吗？
Look to the right of the @.|看看#的右边。
There's a % next to the @.|#旁边有个~。
What do you see beside the %?|~旁边有什么？
Point to the @ before the %.|先指#，再指~。
Start with the % this time.|这次从~开始。
The % is closer to my right hand.|~离我的右手更近。
Can you show me both the @ and the %?|你能把#和~都指给我看吗？
I can see a @ on one side.|我在一边看见了#。
Which side is the % on?|~在哪一边？

There's a @ up high.|高处有个#。
What's underneath the @?|#下面是什么？
Can you reach the % at the bottom?|你够得到下面的~吗？
I see a @ above a %.|我看到#在~上面。
Look up from the % to the @.|从~往上看向#。
Point to the % and look up.|指着~再往上看。
Which is higher, the % or the @?|~和#，哪个更高？
Can you spot the @ at the top?|能找到最上面的#吗？
Slide your finger down to the %.|手指向下滑到~。
Keep your eyes on the @ above the %.|看着~上面的#。

The @ is much bigger than the %.|#比~大得多。
Can you see how tiny the % is?|看到~有多小了吗？
Show me the smaller picture, the %.|给我指指更小的图，也就是~。
Would the % fit inside that big @?|~能装进那么大的#里吗？
Open your arms wide for the big @.|张开手臂，表示这个大大的#。
Make a tiny space for the %.|留个小小的地方给~。
Which picture is bigger, the @ or the %?|#和~，哪张图更大？
Trace a big circle around the @.|绕着#画个大圆圈。
Point to the little % beside the @.|指指#旁边小小的~。
Look how much room the @ takes up!|看，#占了好大一块地方！

The @ is moving toward the %.|#正在向~靠近。
Look, the @ is almost there!|看，#快到了！
Does the % move when the @ comes close?|#靠近时~动了吗？
Watch the space between the @ and the %.|看看#和~之间的空隙。
The % stays still as the @ moves.|#移动时~不动。
Can you follow the @ with your finger?|你能用手指跟着#移动吗？
Where will the @ stop?|#会在哪里停下呢？
The @ stops beside the %.|#停在~旁边。
Here comes the @ from the left.|#从左边过来了。
See how close the @ gets to the %!|看，#离~多近呀！

What happens when the @ goes away?|#离开时发生了什么？
Only the % stays behind.|只剩下~了。
Watch the @ disappear.|看#消失。
Keep looking at the % as the @ fades.|#渐渐消失时，继续看着~。
Can you remember the picture next to the %?|还记得~旁边的图吗？
Wave goodbye to the @ on the left.|挥手和左边的#再见。
The % is still here, but where's the @?|~还在这里，#去哪儿了？
The @ is getting harder to see.|#越来越看不清了。
Try to remember the @ and the %.|试着记住#和~。
Did the @ go away or did the %?|消失的是#还是~呢？

Look for a second @.|再找一个#。
How many @s can you see?|你看到多少#？
One @ here and another one there.|这里一个#，那里还有一个。
Can you point to two @s?|你能指出两个#吗？
Give each @ a little wave.|向每个#挥挥手。
Do these two @s look the same?|这两个#看起来一样吗？
Touch the air in front of each @.|在每个#前面隔空点一下。
Let's count the @s from left to right.|我们从左到右数数#。
One, two, a pair of @s!|一、二，一对#！
Find the @ on the other side.|找找另一边的#。

Two @s and a % make three pictures.|两个#和一个~，一共三张图。
Find the % between the two @s.|找出两个#中间的~。
What's in the middle of the @s?|两个#中间有什么？
Point to the % in the middle.|指指中间的~。
Which picture only appears once, the @ or the %?|哪个只出现了一次，#还是~？
Count the @s, then count the %.|数数#，再数数~。
Skip the @s and show me the %.|跳过#，指给我看~。
The % has a @ on each side.|~两边各有一个#。
Can you see a @ at both ends?|两头都能看到#吗？
Start at the % and look both ways.|从~开始，向两边看。

Clap once when you see the @.|看见#时拍一下手。
When the % appears, tap your knees.|~出现时拍拍膝盖。
Say the name of the @ out loud.|大声说出#的名字。
Wait for the %, then nod your head.|等~出现后点点头。
Can you say @ in a tiny voice?|能小声说出#的英文吗？
When you see the %, give me a smile.|看到~时，对我笑一笑。
Raise one hand for the @ and two for the %.|看到#举一只手，看到~举两只。
Take a little bow when you see the %.|看见~的时候鞠个躬。
Say hello to the @ and blow the % a kiss.|和#打招呼，再给~一个飞吻。
Say @ first and % next.|先说#，再说~。

The % is hiding behind the @.|~藏在#后面。
I can see part of a % behind the @.|我能看到#后面露出了一部分~。
Can you guess what's behind the @?|你能猜到#后面有什么吗？
Which picture is in front of the %?|哪张图在~前面？
Peek around the side of the @.|从#旁边悄悄瞧一瞧。
The @ covers part of the %.|#挡住了~的一部分。
Is there a % hiding back there?|是不是有个~藏在后面？
Look at the edge of the % behind the @.|看看#后面~的边缘。
What can you see over the top of the @?|从#上方能看到什么？
Show me the @ in front.|指指前面的#。

Listen carefully. I want the %.|仔细听，我想要~。
Can you spot the @ without any help?|你能自己找到#吗？
Show me the @, then close your eyes.|指指#，然后闭上眼睛。
Which came first, the @ or the %?|哪个先出现，#还是~？
Wait until you can see both the @ and the %.|等到#和~都出现。
Point to the picture that comes after the @.|指指#后面出现的图。
What popped up just before the %?|~出现之前冒出了什么？
Let's name both pictures, starting with the @.|从#开始说出两张图的名字。
Now say the names in reverse, % first.|这次倒过来说，先说~。
Say goodbye to the @ and the %.|和#、~说再见吧。"""
banks=[a.splitlines() for a in tasks.split('\n\n')]
plural={'snowman':'snowmen','bunny':'bunnies','dress':'dresses','peach':'peaches','fish':'fish','sheep':'sheep','starfish':'starfish','leaf':'leaves','butterfly':'butterflies','cherry':'cherries','strawberry':'strawberries','brush':'brushes','ladybug':'ladybugs','bus':'buses','scarf':'scarves'}
for g in range(10):
 rows=[]
 for r in range(10):
  for k in range(10):
   a,z=groups[(g+k)%10][(r+g*3+k*2)%10]
   b,h=groups[(g+k+3)%10][(r+g*3+k*2+3)%10]
   n=(k+g+r)%10
   en,cn=banks[r][n].split('|')
   en=en.replace('@s',plural.get(a,a+'s'))
   for token,noun in [('@',a),('%',b)]:
    en=en.replace('a '+token,('an ' if noun[0] in 'aeiou' else 'a ')+token).replace(token,noun)
   rows.append([f'game:{a}:{r}:{n}:{b}',en,classifiers(cn.replace('#',z).replace('~',h),z,h)])
 save(1,g*2+1,'听指令 · '+['左右','高低','大小','移动','消失','配对','中间','动作','遮挡','先后'][g]+'起步',(rows[g*10:]+rows[:g*10])[:74])
