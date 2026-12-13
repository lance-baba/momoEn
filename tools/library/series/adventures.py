"""Complete follow-up episodes. Each turn is one cue, spoken by Mia (1) or Leo (2)."""
from .base import unit,line
episodes=[
"""2|送错地方的机器人|听出机器人为什么走错路|car
1 robot Leo, our robot is back from its first delivery! 利奥，我们的机器人第一次送东西回来啦！
2 book Great! Did the library get its books? 太好了！图书馆收到书了吗？
1 book No. The music teacher just called. 没有。音乐老师刚打电话来了。
2 drum Don't tell me she got the books! 别告诉我书送到她那儿了！
1 drum She did. And guess where her drum went. 没错。再猜猜她的鼓去哪儿了。
2 book To the library? 送到图书馆了？
1 drum Yes. It's a very loud day at the library. 对。今天图书馆里可热闹了。
2 robot Let's follow the robot this time. 这次咱们跟着机器人走吧。
1 car Remember our balloon car? It always turned left. 还记得咱们的气球车吗？它总往左拐。
2 robot Maybe this robot has the same problem. 也许机器人也有这个毛病。
1 book I'll put a book in its basket. 我把一本书放进它的篮子里。
2 robot Off it goes, straight down the hall. 出发了，顺着走廊一直往前走。
1 robot Now it needs to turn left for the library. 现在得左拐去图书馆了。
2 robot Wait, it turned right! 等等，它右拐了！
1 drum Straight into the music room again. 又直奔音乐教室了。
2 robot Mia, how does it know which way to go? 米娅，它怎么知道该往哪边走？
1 star It follows the stars we put on the floor. 它跟着我们贴在地板上的星星走。
2 star Blue stars for books, yellow stars for drums. 蓝星星指引送书的路，黄星星指引送鼓的路。
1 star Oh! There's a blue star by the music room. 哎呀！音乐教室旁有颗蓝星星。
2 star And a yellow one by the library! 图书馆旁还有颗黄星星！
1 star We put the stars in the wrong places. 是我们把星星贴反了。
2 star Let's switch them and try again. 把它们对调，再试一次。
1 robot Here comes the robot. Left at the corner! 机器人来了。在转角左拐了！
2 book One book, right where it belongs. 一本书，送对地方了。
1 drum Now let's get that drum back. 现在把那面鼓送回去吧。
2 robot Can I ride in the basket this time? 这次我能坐进篮子里吗？
1 basket Only if you can fit! 那得看你能不能坐得下！""",
"""2|科学展的星空|听出光线和星星的关系|star
2 lamp Mia, the science fair opens in ten minutes! 米娅，科学展十分钟后就开门了！
1 star Is our night sky ready, Leo? 利奥，我们的星空准备好了吗？
2 box Almost. The box is on the table. 快了，盒子已经放在桌上了。
1 lid And the lid has a hundred tiny holes. 盖子上有一百个小孔。
2 lamp I'll turn on the little lamp inside. 我把里面的小灯打开。
1 star Now we should see stars on the wall. 现在墙上应该有星星了。
2 lamp I don't see a single star. 我一颗星星也看不到。
1 lamp Did the lamp go out? 灯灭了吗？
2 lamp No, it's still on. 没有，还亮着呢。
1 lid Maybe the holes are too small. 也许是孔太小了。
2 lid But they worked last night at my house. 可昨晚在我家还好好的。
1 clock Last night? What was different then? 昨晚？那时候有什么不一样？
2 moon Well, it was dark in my room. 嗯，我的房间里很暗。
1 sun And here the sun is coming through those big windows! 可这里的阳光正从那些大窗户照进来！
2 lamp We can't turn off the sun. 我们可关不掉太阳。
1 box No, but we can make a little dark room. 关不掉，但我们可以搭个小暗室。
2 blanket What about that big blanket under the table? 桌子下面那条大毯子怎么样？
1 chair We could hang it over two chairs. 我们可以把它搭在两把椅子上。
2 blanket Like a tent! 就像个帐篷！
1 book I'll put some white paper inside for a screen. 我在里面放张白纸当屏幕。
2 box I'll slide the box under the blanket. 我把盒子推进毯子下面。
1 star Oh, Leo! The stars are back! 哇，利奥！星星回来了！
2 star There's a little bear made of stars. 有一只星星组成的小熊。
1 bear You put a bear in our sky? 你在我们的星空里放了只熊？
2 star I made those holes just for you. 那几个孔是我特地为你打的。
1 clock The doors are opening. Here come the kids! 门开了。孩子们来了！
2 moon Welcome to our tent! Who wants to see the night sky? 欢迎来到我们的帐篷！谁想看夜空？
1 sun And it's only nine in the morning! 现在才早上九点呢！""",
"""3|录音里多了一句话|根据声音的远近推断来源|recording
1 mic Leo, did you change the ending of our radio show? 利奥，你改了咱们电台节目的结尾吗？
2 mic No. Why? Is something missing? 没有。怎么了？少了什么吗？
1 mic Actually, there's an extra voice in the recording. 恰好相反，录音里多了一个声音。
2 mic What does it say? 它说了什么？
1 mic Right after we say goodbye, someone whispers, “Try again.” 就在我们说完再见之后，有人小声说“再试一次”。
2 mic That's a little creepy. Play it again. 有点吓人。再放一遍。
1 mic There. Did you hear it? 就是这儿。听见了吗？
2 ball Yes, and there's a soft thump just before the whisper. 听见了，耳语前还有一声轻轻的撞击声。
1 bottle Please tell me it's not another singing bottle. 可别又是个会唱歌的瓶子。
2 mic This time we had two microphones. 这次我们用了两个麦克风。
1 mic Mine was on the desk. Yours was by the open window. 我的在桌上，你的在开着的窗户旁边。
2 mic Let's listen to each recording on its own. 我们把两段录音分开听吧。
1 mic On mine, I can barely hear the voice. 我这段里几乎听不见那个声音。
2 mic On mine, it's almost as loud as we are. 我这段里，那声音几乎和咱们说话一样响。
1 tree So whoever said it was probably outside. 这么说，说话的人可能在外面。
2 ball There's a basketball court right below our window. 咱们窗户正下方是篮球场。
1 ball That would explain the thump! 这就能解释那声撞击了！
2 ball Mia, look down there. It's my little brother. 米娅，往下看。是我弟弟。
1 ball He just missed a shot. Is he talking to himself? 他刚才投篮没中。他在自言自语吗？
2 ball He always says “Try again” when he misses. 他每次投不中都会说“再试一次”。
1 mic Let's ask him if he was practicing here yesterday. 问问他昨天是不是也在这儿练球。
2 clock He says he was here until four. 他说他在这里练到了四点。
1 clock We finished recording at three thirty. That fits. 我们三点半录完，时间对得上。
2 mic Should we take his voice out of the show? 要把他的声音从节目里删掉吗？
1 mic Yes. But let's invite him to tell his own story. 要。不过，我们可以邀请他自己来讲讲。
2 ball About all the shots he missed? 讲他多少次没投中吗？
1 ball About the first one that went in. 讲第一次投中的那一球。""",
"""3|慢了一拍的广播|比较两个位置的声音和时间|recording
2 mic Mia, we have a problem with the sports day broadcast. 米娅，运动会的广播出了点问题。
1 mic Let me guess. Another mystery voice? 我猜猜，又有神秘的声音了？
2 mic This time it's my own voice. I can hear it twice. 这次是我自己的声音。我能听见两遍。
1 mic Where were you standing when that happened? 当时你站在哪里？
2 tree At the far end of the field, under the big tree. 在操场最远的那头，大树底下。
1 mic I was by the school doors. It sounded fine there. 我在学校门口听着一切正常。
2 clock We have twenty minutes before the first race. 离第一场比赛还有二十分钟。
1 drum Let's play a recording of a single drumbeat. 我们放一段只敲了一下鼓的录音吧。
2 drum Good idea. One beat should be easy to count. 好主意。只敲一下很容易数清楚。
1 drum By the doors, I hear one clear beat. 在门口，我听见清清楚楚的一声。
2 tree Under the tree, I hear two. 在树下，我听见两声。
1 tree What if the sound is bouncing off the gym wall? 会不会是声音碰到体育馆的墙又反射回来了？
2 mic Maybe. But there's a second speaker up in this tree. 有可能。不过这棵树上还装了第二个扬声器。
1 mic Let's ask the coach to turn off the speaker in the tree. 请教练把树上的扬声器关掉试试。
2 drum Now I hear just one beat, and it's much quieter. 现在我只听见一声，而且小多了。
1 mic That's the sound from the speaker by the doors. 那是从门口的扬声器传来的声音。
2 mic So both speakers were playing the same recording. 这么说，两个扬声器放的是同一段录音。
1 clock Right, but the sound from the doors has farther to travel. 对，但从门口传来的声音要走更远的路。
2 tree It reaches the tree a little later! 所以它传到树下时就晚了一点！
1 mic Let's try standing halfway between the speakers. 我们试试站在两个扬声器正中间吧。
2 drum The coach turned them both back on. One beat! 教练重新打开了两个扬声器。只有一声！
1 clock Same distance, same arrival time. 距离相同，声音同时到达。
2 mic We could record our show here, right in the middle. 我们可以在这儿录节目，正好在中间。
1 ball In the middle of the running track? 在跑道正中间吗？
2 tree Good point. Let's move over to the grass. 说得对。我们挪到草地上吧。
1 mic Still halfway between the speakers, and safely off the track. 到两个扬声器的距离还是一样，也安全地离开了跑道。
2 mic Welcome to sports day, everyone! 欢迎大家参加运动会！
1 mic For once, Leo, I'm glad you only said that once. 利奥，难得有一回，我很高兴你只说了一遍。"""
]

def lessons():
 for text in episodes:
  head,*lines=text.splitlines()
  band,title,goal,word=head.split('|')
  rows=[]
  for turn in lines:
   voice,prop,pair=turn.split(' ',2)
   en,cn=pair.rsplit(' ',1)
   scene='park' if prop in ('ball','tree') else 'books'
   rows.append(line(scene,prop,'book','talk',en,cn,int(voice)))
  yield unit(title,goal,word,rows)
