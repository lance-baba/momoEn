from common import save
# Each concrete target has a specific clue and response, a stable picture and a motion.
words="""小动物来啦
cat|小猫|Point to those whiskers.|指指那几根胡须。|Meow, meow!
dog|小狗|Watch that tail wag.|看看尾巴在摇。|Woof, woof!
bunny|小兔|Wiggle those long ears.|动动长耳朵。|Hop, hop!
duck|小鸭|Waddle like a duck.|像鸭子一样摇摇摆摆。|Quack, quack!
pig|小猪|Make a funny snout.|做个小猪鼻子。|Oink, oink!
cow|奶牛|Look at those black spots.|看看那些黑斑。|Moo, moo!
sheep|绵羊|Feel that fluffy wool.|摸摸蓬松的羊毛。|Baa, baa!
chick|小鸡|Flap those tiny wings.|扇扇小翅膀。|Cheep, cheep!
frog|青蛙|Bend down and jump.|蹲下再跳起来。|Ribbit, ribbit!
bird|小鸟|Spread your arms like wings.|像展开翅膀那样张开双臂。|Tweet, tweet!

水果篮
apple|苹果|Take a crunchy bite.|脆脆地咬一口。
pear|梨|Feel the round bottom.|摸摸圆圆的底部。
banana|香蕉|Peel it from the top.|从上面剥开。
orange|橙子|Smell that fresh juice.|闻闻新鲜的果汁。
lemon|柠檬|Make a sour face.|做个酸酸的表情。
peach|桃子|Feel the fuzzy skin.|摸摸毛茸茸的果皮。
melon|甜瓜|Tap the big melon.|拍拍大甜瓜。
strawberry|草莓|Find the tiny seeds.|找找小小的籽。
cherry|樱桃|Look at the long stem.|看看长长的梗。
pineapple|菠萝|Point to the spiky leaves.|指指尖尖的叶子。

玩具角
ball|球|Roll the ball to me.|把球滚给我。
kite|风筝|Let it fly high.|让它飞高高。
drum|鼓|Tap out a beat.|打个节拍。
train|小火车|Listen to the whistle.|听听汽笛声。
car|小汽车|Spin a little wheel.|转转小轮子。
boat|小船|Let it float along.|让它漂走吧。
plane|飞机|Fly it over my head.|让它飞过我的头顶。
block|积木|Put it on the pile.|把它叠到上面。
doll|娃娃|Rock the doll gently.|轻轻摇一摇娃娃。
bear|小熊|Give it a big cuddle.|给它一个大大的拥抱。

穿衣小游戏
hat|帽子|Put it on your head.|把它戴在头上。
sock|袜子|Wiggle your toes inside.|在里面动动脚趾。
shoe|鞋子|Tap it on the floor.|用它点点地板。
boot|靴子|Splash in a puddle.|踩踩水坑。
coat|外套|Zip it all the way up.|把拉链拉到顶。
shirt|衬衫|Find a little button.|找找小纽扣。
scarf|围巾|Feel the soft fabric.|摸摸柔软的布料。
mitten|连指手套|Find the thumb.|找找拇指的位置。
dress|连衣裙|Give it a little twirl.|穿着它转个圈。
bag|包|Look inside the pocket.|看看口袋里面。

花园里
tree|树|Reach up to the branches.|伸手够够树枝。
leaf|叶子|Watch it float down.|看它飘落下来。
flower|花|Smell the petals.|闻闻花瓣。
bee|蜜蜂|Buzz like a bee.|学蜜蜂嗡嗡叫。
butterfly|蝴蝶|Move your hands like wings.|两手像翅膀一样扇动。
snail|蜗牛|Move very slowly.|慢慢地移动。
worm|蚯蚓|Wiggle like a worm.|像蚯蚓那样扭动。
ladybug|瓢虫|Count the black dots.|数数黑色小点。
rock|石头|Pretend to be very still.|假装一动也不动。
mushroom|蘑菇|See the little cap?|看到小伞盖了吗？

厨房里
cup|杯子|Pretend to take a sip.|假装喝一口。
spoon|勺子|Stir the soup slowly.|慢慢搅拌汤。
bowl|碗|Make a bowl with your hands.|双手捧成碗状。
plate|盘子|Draw a circle in the air.|在空中画个圆。
pot|锅|Watch the steam rise.|看热气升起来。
pan|平底锅|Pretend to flip a pancake.|假装给煎饼翻面。
bottle|瓶子|Turn the cap around.|拧一拧瓶盖。
lid|盖子|Put it back on top.|把它盖回去。
napkin|餐巾|Wipe your little chin.|擦擦小下巴。
basket|篮子|Hold the handle.|握住提手。

出门去
bus|公交车|Wave to the driver.|向司机挥挥手。
truck|卡车|Look at the big wheels.|看看大轮子。
bike|自行车|Ring the little bell.|按一按小车铃。
taxi|出租车|Hold up your hand.|把手举起来。
van|面包车|Slide the door open.|把门滑开。
tractor|拖拉机|Drive across the farm.|开过农场。
rocket|火箭|Count down to takeoff.|倒数准备发射。
ship|大船|Sail across the sea.|驶过大海。
helicopter|直升机|Spin your finger around.|手指转圈圈。
scooter|滑板车|Push with one foot.|用一只脚蹬地。

海边朋友
fish|鱼|Swish your tail.|甩甩尾巴。
whale|鲸鱼|Blow a little fountain.|喷出小水柱。
crab|螃蟹|Walk sideways.|横着走。
seal|海豹|Clap your flippers.|拍拍鳍足。
turtle|海龟|Hide inside your shell.|躲进壳里。
starfish|海星|Spread your five fingers.|张开五根手指。
dolphin|海豚|Leap over a wave.|跃过浪花。
shark|鲨鱼|Make a fin with your hand.|用手比个鱼鳍。
shell|贝壳|Listen for the sea.|听听大海的声音。
penguin|企鹅|Take tiny steps.|迈小小的步子。

身边的小物
book|书|Turn the page.|翻一页。
clock|钟|Listen to it tick.|听它嘀嗒响。
lamp|灯|Pretend to turn it on.|假装打开灯。
chair|椅子|Have a little seat.|坐一会儿。
table|桌子|Tap the top gently.|轻轻拍桌面。
bed|床|Pretend to fall asleep.|假装睡着了。
pillow|枕头|Rest your cheek on it.|把脸颊靠在上面。
blanket|毯子|Tuck your feet in.|把脚盖好。
brush|刷子|Brush your hair softly.|轻轻梳头发。
towel|毛巾|Dry your little hands.|擦干小手。

看天空
sun|太阳|Feel the warmth.|感受暖意。
moon|月亮|Make a crescent with your hand.|用手比个弯月。
star|星星|Twinkle with your fingers.|用手指做闪烁的动作。
cloud|云朵|Drift across the sky.|飘过天空。
rainbow|彩虹|Draw a big arch.|画一个大拱形。
raindrop|雨滴|Tap your palm once.|在手心点一下。
snowflake|雪花|Float down gently.|轻轻飘下来。
snowman|雪人|Point to the carrot nose.|指指胡萝卜鼻子。
balloon|气球|Let it float up.|让它飘起来。
windmill|风车|Turn your arms in circles.|双臂转圈圈。"""
# Five games per theme. Rotate prompts and pairings across targets.
games="""Can you see the @?|你看到#了吗？
There's a @!|有个#！
Say hello to the @.|和#打个招呼。
What's that little picture?|那张小图是什么？
It's a @.|是#。
Show me the @.|给我指指#。
Here comes the @.|#来了。
I spy a @.|我发现一个#。
Let's find the @.|我们找找#。
Look, a @!|看，#！

The @ goes up.|#往上了。
Watch the @ come down.|看#往下。
The @ slides to the left.|#滑向左边。
Now the @ goes right.|现在#向右移。
The @ is hiding.|#躲起来了。
Where did the @ go?|#去哪儿了？
There's the @ again!|#又出现了！
The @ is getting bigger.|#变大了。
What a tiny @!|多小的#呀！
Wave to the @.|向#挥挥手。

Is this the @ or the %?|这是#还是~？
Can you find the @ next to the %?|能在~旁边找到#吗？
Which one is the @?|哪个是#？
Do you remember the @?|还记得#吗？
Let's pick the @ this time.|这次选#吧。
Is the @ on this side?|#在这边吗？
Point to the @, not the %.|指指#，别指~。
I see a % and a @.|我看到~和#。
Show me the @ first.|先指指#。
Can you name the @?|你会说#的名字吗？

Yes, that's the @!|对，那是#！
The @ is right here.|#就在这里。
We found the @ together.|我们一起找到了#。
Hello again, little @.|又见面了，小小的#。
One @, all by itself.|只有一个#。
Look closely at the @.|仔细看看#。
I like this @.|我喜欢这个#。
Here's our little @.|我们的#在这里。
You spotted the @!|你发现了#！
Let's say it together. @!|一起说，#！

The @ and the % are together.|#和~在一起。
Here's the @ beside the %.|#就在~旁边。
The @ is above the %.|#在~上面。
The @ is below the %.|#在~下面。
The @ comes before the %.|#排在~前面。
The @ comes after the %.|#排在~后面。
First the @, then the %.|先是#，再是~。
Let's count the @ and the %.|我们来数数#和~。
One @ and one %.|一个#，一个~。
Goodbye, @. Goodbye, %.|再见，#。再见，~。"""
measure=dict(zip([w.split('|')[1] for g in words.split('\n\n') for w in g.splitlines()[1:]],
 "只只只只只头只只只只"+"个个根个个个个颗颗个"+"个只面列辆艘架块个只"+"顶只只只件件条只条个"+"棵片朵只只只条只块朵"+"只把只只口口只个张只"+"辆辆辆辆辆辆枚艘架辆"+"条头只只只只只条枚只"+"本座盏把张张个条把条"+"个轮颗朵道滴片个个架"))
def classifiers(s,z,h):
 for word in [z,h]:
  s=s.replace('个'+word,measure[word]+word)
 return s
banks=[g.splitlines() for g in games.split('\n\n')]
for g,group in enumerate(words.split('\n\n')):
 title,*items=group.splitlines()
 items=[w.split('|') for w in items]
 rows=[]
 for j in range(10):
  a,z,en,cn,*_=items[j]
  b,h=items[(j+3+g%5)%10][:2]
  for game in [0,1,1,2,3,4]:
   m=(j+g*(game+1)+game*3)%10
   if game==1 and rows[-1][0].startswith('tile:'+a+':1:'):m=(m+3)%10
   def insert(s):
    for char,noun in [('@',a),('%',b)]:
     s=s.replace('a '+char,('an ' if noun[0] in 'aeiou' else 'a ')+char).replace(char,noun)
    return classifiers(s.replace('#',z).replace('~',h),z,h)
   rows.append([f'tile:{a}:{game}:{m}:{b}',*map(insert,banks[game][m].split('|'))])
   if game==0:rows.append([f'tile:{a}:5:0:{b}',en,cn])
 save(0,g,title,rows)
 # Delayed recall uses different pairings and questions
 review=[]
 for r in range(4):
  for j in range(10):
   a,z=items[(j*3+r)%10][:2];b,h=items[(j*3+r+6)%10][:2]
   game=[2,3,1,4][r];m=((j*3+r)+g*(game+1)+game*3+5)%10
   review.append([f'tile:{a}:{game}:{m}:{b}',*map(insert,banks[game][m].split('|'))])
 save(0,g+10,title+' · 听音找图',review)
