"""A map listening game. Facts, follow-up questions and cross-country comparisons."""
from common import save
countries="""JP|Japan|日本|Tokyo|东京|Asia|亚洲|Mount Fuji is the highest mountain in Japan.|富士山是日本最高的山。|It is a volcano on the island of Honshu.|它是本州岛上的一座火山。
KR|South Korea|韩国|Seoul|首尔|Asia|亚洲|The Han River flows through Seoul.|汉江流经首尔。|People ride bikes along its banks.|人们沿着河岸骑车。
TH|Thailand|泰国|Bangkok|曼谷|Asia|亚洲|Some markets in Thailand are on the water.|泰国有些市场在水上。|Sellers bring fruit and vegetables in boats.|商贩用船运来水果和蔬菜。
VN|Vietnam|越南|Hanoi|河内|Asia|亚洲|Vietnam has a long coast shaped like a letter S.|越南有一条像字母 S 的漫长海岸线。|Hanoi lies in the north of the country.|河内在越南北部。
IN|India|印度|New Delhi|新德里|Asia|亚洲|The Taj Mahal stands beside a river in Agra.|泰姬陵坐落在阿格拉的河边。|Its white marble changes color in different light.|白色大理石在不同光线下呈现不同颜色。
NP|Nepal|尼泊尔|Kathmandu|加德满都|Asia|亚洲|Some of the world's highest peaks are in Nepal.|世界上一些最高的山峰位于尼泊尔。|Its national flag looks like two triangles joined together.|国旗像两个连在一起的三角形。
CN|China|中国|Beijing|北京|Asia|亚洲|Giant pandas eat mostly bamboo.|大熊猫主要吃竹子。|Wild pandas live in mountain forests in China.|野生大熊猫生活在中国的山林里。
MN|Mongolia|蒙古国|Ulaanbaatar|乌兰巴托|Asia|亚洲|Much of Mongolia is covered in wide grasslands.|蒙古国有大片草原。|Some families move with their animals to find fresh grass.|有些家庭带着牲畜迁徙，寻找新鲜牧草。
FR|France|法国|Paris|巴黎|Europe|欧洲|The Eiffel Tower was built for a world fair.|埃菲尔铁塔是为世界博览会建造的。|An elevator can take visitors high above Paris.|游客能乘电梯到高处俯瞰巴黎。
IT|Italy|意大利|Rome|罗马|Europe|欧洲|Italy looks a little like a boot on a map.|地图上的意大利有点像靴子。|The island near its toe is called Sicily.|靠近靴尖的岛屿叫西西里岛。
ES|Spain|西班牙|Madrid|马德里|Europe|欧洲|Madrid sits on a high plateau.|马德里位于高原上。|It is near the center of Spain, far from the coast.|它靠近西班牙中部，远离海岸。
PT|Portugal|葡萄牙|Lisbon|里斯本|Europe|欧洲|Colorful tiles decorate many buildings in Lisbon.|里斯本很多建筑上都有彩色瓷砖。|Yellow trams carry people up and down steep hills.|黄色电车载着乘客上下陡坡。
DE|Germany|德国|Berlin|柏林|Europe|欧洲|Berlin has a large island full of museums.|柏林有一个聚集了多座博物馆的大岛。|The river flows around both sides of the island.|河水从岛的两侧流过。
AT|Austria|奥地利|Vienna|维也纳|Europe|欧洲|Many famous composers once lived in Vienna.|很多著名作曲家曾住在维也纳。|Today you can still hear their music in concert halls.|如今仍能在音乐厅听到他们的作品。
GR|Greece|希腊|Athens|雅典|Europe|欧洲|The ancient Olympic Games began in Greece.|古代奥运会起源于希腊。|The first modern Olympics took place in Athens.|第一届现代奥运会在雅典举行。
IE|Ireland|爱尔兰|Dublin|都柏林|Europe|欧洲|The west coast of Ireland has tall sea cliffs.|爱尔兰西海岸有高耸的海崖。|Many kinds of seabirds nest on the rocks.|许多海鸟在岩石上筑巢。
NO|Norway|挪威|Oslo|奥斯陆|Europe|欧洲|Ice once carved deep valleys along the coast of Norway.|冰川曾在挪威沿岸刻出深谷。|Sea water filled them and formed narrow fjords.|海水涌入，形成狭长的峡湾。
SE|Sweden|瑞典|Stockholm|斯德哥尔摩|Europe|欧洲|The center of Stockholm spreads across several islands.|斯德哥尔摩市中心跨越多个岛屿。|Bridges connect the different parts of the city.|桥梁连接着城市的各个部分。
FI|Finland|芬兰|Helsinki|赫尔辛基|Europe|欧洲|Finland has thousands of lakes.|芬兰有成千上万个湖泊。|Many of them freeze over during the winter.|很多湖泊冬天会结冰。
IS|Iceland|冰岛|Reykjavik|雷克雅未克|Europe|欧洲|Iceland has both glaciers and active volcanoes.|冰岛既有冰川也有活火山。|Heat from underground helps keep homes warm.|地下热能帮助居民给房子供暖。
EG|Egypt|埃及|Cairo|开罗|Africa|非洲|The Nile runs through Cairo on its way north.|尼罗河向北流经开罗。|It carries water toward the Mediterranean Sea.|它把水带向地中海。
KE|Kenya|肯尼亚|Nairobi|内罗毕|Africa|非洲|There is a national park right next to Nairobi.|内罗毕旁边就有国家公园。|Sometimes visitors can see giraffes with city buildings behind them.|游客有时能看到长颈鹿，身后就是城市高楼。
MA|Morocco|摩洛哥|Rabat|拉巴特|Africa|非洲|Morocco has mountains, beaches and desert landscapes.|摩洛哥有山脉、海滩和沙漠。|Rabat is on the Atlantic coast.|拉巴特在大西洋沿岸。
GH|Ghana|加纳|Accra|阿克拉|Africa|非洲|Cocoa trees grow in warm parts of Ghana.|可可树生长在加纳温暖的地区。|Chocolate makers use the seeds inside the pods.|巧克力制造者使用果荚里的种子。
ET|Ethiopia|埃塞俄比亚|Addis Ababa|亚的斯亚贝巴|Africa|非洲|Ethiopia is famous for its coffee plants.|埃塞俄比亚以咖啡树闻名。|Coffee beans are actually seeds from a fruit.|咖啡豆其实是果实里的种子。
MG|Madagascar|马达加斯加|Antananarivo|塔那那利佛|Africa|非洲|Madagascar is a large island in the Indian Ocean.|马达加斯加是印度洋上的大岛。|Wild lemurs are native to this part of the world.|这里是野生狐猴的原生地。
SN|Senegal|塞内加尔|Dakar|达喀尔|Africa|非洲|Dakar stands on a narrow piece of land by the sea.|达喀尔位于海边一块狭长的陆地上。|Fishing boats bring fresh fish into local markets.|渔船把鲜鱼送到当地市场。
TZ|Tanzania|坦桑尼亚|Dodoma|多多马|Africa|非洲|The tallest mountain in Africa is in Tanzania.|非洲最高的山位于坦桑尼亚。|The top of Mount Kilimanjaro can be covered in snow.|乞力马扎罗山顶有时白雪覆盖。
CA|Canada|加拿大|Ottawa|渥太华|North America|北美洲|A long canal runs through Ottawa.|一条长运河穿过渥太华。|In cold winters, people skate on the frozen canal.|寒冬里人们在结冰的运河上滑冰。
MX|Mexico|墨西哥|Mexico City|墨西哥城|North America|北美洲|Mexico City sits high above sea level.|墨西哥城海拔很高。|Parts of the city were built on an old lake bed.|部分城区建在古老的湖床上。
CU|Cuba|古巴|Havana|哈瓦那|North America|北美洲|Cuba is the largest island in the Caribbean.|古巴是加勒比海最大的岛屿。|Havana has a long walkway beside the sea.|哈瓦那有一条很长的海滨步道。
JM|Jamaica|牙买加|Kingston|金斯敦|North America|北美洲|Reggae music began in Jamaica.|雷鬼音乐起源于牙买加。|The island also has mountains and waterfalls.|这座岛上还有山脉和瀑布。
BR|Brazil|巴西|Brasilia|巴西利亚|South America|南美洲|Much of the Amazon rainforest lies in Brazil.|亚马孙雨林很大一部分位于巴西。|Rain falls often and tall trees grow close together.|这里经常下雨，高大的树木紧密生长。
AR|Argentina|阿根廷|Buenos Aires|布宜诺斯艾利斯|South America|南美洲|Argentina stretches a long way from north to south.|阿根廷从北到南跨度很大。|The far south is much colder than the north.|最南端比北部冷得多。
CL|Chile|智利|Santiago|圣地亚哥|South America|南美洲|Chile is a long, narrow country beside the Pacific Ocean.|智利是太平洋边一个狭长的国家。|One of the world's driest deserts is in its north.|世界上最干旱的沙漠之一位于其北部。
PE|Peru|秘鲁|Lima|利马|South America|南美洲|The ancient city of Machu Picchu sits high in the Andes.|马丘比丘古城高踞安第斯山中。|Stone steps connect its terraces.|石阶把一层层台地连起来。
AU|Australia|澳大利亚|Canberra|堪培拉|Oceania|大洋洲|Kangaroos use their strong back legs to jump.|袋鼠用强壮的后腿跳跃。|Their long tails help them balance.|长尾巴帮助它们保持平衡。
NZ|New Zealand|新西兰|Wellington|惠灵顿|Oceania|大洋洲|A kiwi is a bird that cannot fly.|几维鸟是一种不会飞的鸟。|It uses a long bill to find food in the ground.|它用长嘴在土里寻找食物。
FJ|Fiji|斐济|Suva|苏瓦|Oceania|大洋洲|Fiji is a group of islands in the Pacific.|斐济是太平洋上的一个群岛国家。|Coral reefs provide homes for colorful fish.|珊瑚礁为五彩缤纷的鱼儿提供家园。
WS|Samoa|萨摩亚|Apia|阿皮亚|Oceania|大洋洲|Many villages in Samoa are near the coast.|萨摩亚有很多村庄靠海。|The islands have warm weather throughout the year.|这些岛屿全年气候温暖。"""
import re
cards=[r.split('|') for r in countries.splitlines()]
patterns="""Open your atlas and look for A.|打开地图册，找找甲。
Our next postcard comes from A.|下一张明信片来自甲。
We're flying to A on our imaginary plane.|我们要坐想象中的飞机去甲。
Can you spot A on a world map?|你能在世界地图上找到甲吗？
Today our map club is exploring A.|今天我们的地图社要探索甲。

A is part of C.|甲属于丙。
You'll find A in C.|你可以在丙找到甲。
Which continent is A in? It's in C.|甲在哪个大洲？在丙。
Try looking in C to find A.|试着在丙寻找甲。
We're in the part of the world called C, visiting A.|我们正在丙的甲旅行。

The capital of A is B.|甲的首都是乙。
Look for the star that marks B, the capital.|找找标出首都乙的星号。
If you're heading for the capital, you'll be going to B.|要去首都，你就得去乙。
Can you name the capital of A? It's B.|你能说出甲的首都吗？是乙。
Our first stop is B, the capital city of A.|第一站是甲的首都乙。

Put a pin next to B to mark our visit.|在乙旁边插个图钉，标记我们来过。
Let's write B on the back of our postcard.|把乙写在明信片背面吧。
Try saying the name of the city slowly. B.|试着慢慢说出这个城市的名字，乙。
Draw a circle around B with your finger.|用手指绕着乙画一个圈。
I wonder what it would be like to live in B.|我很好奇住在乙会是什么感觉。

Imagine sending a postcard home from A.|想象从甲给家里寄明信片。
What picture would you draw to remind you of A?|你会画什么来帮助自己记住甲？
Which of those details about A surprised you?|甲的哪些细节让你感到意外？
Think of one thing you'd like to see in A.|想想到了甲你想看什么。
Choose a fact about A to share with a friend.|挑一个关于甲的知识和朋友分享。

Is B the capital of A or D?|乙是甲还是丁的首都？
Does B belong on the map of D or A?|乙应该标在丁还是甲的地图上？
Which city is the capital of A, E or B?|甲的首都是戊还是乙？
Where would you find B, in A or in D?|你会在甲还是丁找到乙？
Should we put our star beside B or E for A?|要标出甲的首都，星号该放在乙还是戊旁边？

That's right. B is in A, and E is in D.|没错，乙在甲，戊在丁。
Remember the pair, A and its capital, B.|记住这一对，甲和它的首都乙。
B goes with A on our map.|在地图上乙与甲配对。
Our answer is A, the country with B as its capital.|答案是甲，它的首都是乙。
Keep B on your card for A.|把乙留在你为甲做的卡片上。"""
banks=[x.splitlines() for x in patterns.split('\n\n')]
for part in range(10):
 rows=[]
 for offset in range(4):
  j=part*4+offset
  code,a,z,b,h,c,w,detail,zh,more,translation=cards[j]
  _,d,q,e,y=cards[(j+13)%40][:5]
  def insert(s):
   for token,val in zip('ABCDE',[a,b,c,d,e]):s=re.sub(r'\b'+token+r'\b',val,s)
   for token,val in zip('甲乙丙丁戊',[z,h,w,q,y]):s=s.replace(token,val)
   return s
  for n,bank in enumerate(banks):
   l,r=bank[(j*3+n)%5].split('|')
   rows.append([f'flag:{code}:{n}:{b}',insert(l),insert(r)])
   if n==3:rows.extend([[f'flag:{code}:4:{a}',detail,zh],[f'flag:{code}:5:{b}',more,translation]])
 save(2,part*2,'地图旅行 · '+cards[part*4][2]+'等四国',rows)
