"""School science club, two self-contained three-part adventures."""
from .base import unit,line

scripts = [
"""气球车 · 没有马达|听出小车的动力来源|balloon
car Mia, the school race is tomorrow! 米娅，学校的赛车比赛就在明天！
car I know, Leo. But our car doesn't have a motor. 我知道，利奥。可咱们的车没有马达呀。
balloon What if we use this balloon? 用这个气球怎么样？
balloon A balloon? How's that going to move a car? 气球？它怎么带得动小车呀？
balloon Watch. I'll blow it up and let go. 看好了，我把它吹起来，再松手。
balloon Whoa! The air shoots out the back! 哇！空气从后面喷出来了！
car And the balloon flies forward! 气球就往前飞了！
car Let's try that on our car! 咱们装到车上试试！""",
"""气球车 · 爱转弯的车|听出小车偏向哪边|car
balloon Okay, Leo. The balloon's on. I'm holding it shut. 好了，利奥。气球装好了，我捏着气球口呢。
car Ready, Mia? Let go! 准备好了吗，米娅？松手！
car Wait! Why's our car turning left? 等等！咱们的车怎么往左拐了？
chair Hey! That's my chair! 哎！那是我的椅子！
car Is one of the wheels stuck? 是不是有个轮子卡住了？
car Nope. They all spin. 没有，轮子都转得动。
balloon Look where the air comes out. It's blowing sideways! 看气球口，气往旁边喷了！
balloon Let's turn it so the air goes straight back. 咱们转一下，让气直直地往后喷。""",
"""气球车 · 最后一英寸|听出比赛结果|balloon
car Race day, Mia. Which way is the air going to go? 比赛啦，米娅。这次气会往哪儿喷？
balloon Straight back. I've got the balloon. 直直地往后喷。我捏着气球呢。
car Three, two, one, go! 三、二、一，出发！
car It's going straight, Leo! Your chair's safe! 利奥，小车走直线了！你的椅子安全啦！
car Uh-oh. It's slowing down. 哎呀，小车慢下来了。
car Come on, little car! Just one more inch! 加油，小车！就差一英寸了！
car We crossed the finish line! 咱们冲过终点线了！
balloon And we didn't even need a motor. 连马达都没用上呢。""",
"""校园电台 · 神秘的哨声|辨认录音中的异常声音|whistle
clock Leo, there's something weird on today's recording. 利奥，今天的录音里有个怪声音。
bird That high whistle behind your voice, Mia? 米娅，你说的是你说话时背景里那声尖尖的哨音？
bird Yeah. At first I thought it was a bird. 嗯。起初我还以为是鸟叫。
clock A bird that whistles at exactly noon? Every day? 有只鸟每天都在十二点整吹口哨？
book That's when we start our radio show in the library. 那正是我们在图书馆开录电台节目的时候。
tree If it's a bird, shouldn't we hear it outside, too? 要是鸟叫，在外面应该也能听见吧？
tree Let's find out. I'll leave a recorder in the library. 试试就知道了。我留一台录音机在图书馆。
clock I'll bring another one to the courtyard tomorrow. 明天我再带一台到院子里去。""",
"""校园电台 · 两段录音|比较室内外的线索|recording
clock It's noon, Mia. Any sign of our mystery bird? 十二点了，米娅。咱们那只神秘的小鸟有动静吗？
bird I hear kids eating lunch and a few birds, but no whistle. 能听见同学们在吃午饭，还有几声鸟叫，可没有哨声。
book Let's play the recording from the library. 咱们听听图书馆那台录音机录到了什么。
book There's the whistle! Right at noon. 哨声在这儿！刚好十二点。
clock What switches on in the library at noon? 图书馆里有什么东西一到十二点就会启动？
windmill The fan by the window. It's on a timer. 窗边的风扇。它设了定时。
bottle And look what's in front of it. An empty bottle. 再看看风扇前面是什么。一个空瓶子。
bottle Wait. What if the bottle's doing the whistling? 等等，会不会是瓶子在吹口哨？""",
"""校园电台 · 会唱歌的瓶子|听出实验怎样验证猜想|bottle
bottle Mia, leave the fan on. Let's test that bottle. 米娅，别关风扇。咱们试试那个瓶子。
windmill Okay. I can still hear the whistle. 好，哨声还在。
bottle Now slide the bottle away from the fan. 把瓶子从风扇前面移开。
bottle It's gone! Now all I hear is the sound of the fan. 哨声没了！只剩下风扇声。
bottle Slide it back. Same spot. 再推回去，就放在原来的位置。
windmill There it is! The air blows right across the mouth of the bottle. 又响了！风正好吹过瓶口。
book So, do we cut the whistle out of the show? 那咱们要把节目里的哨声剪掉吗？
bottle No way. Let's introduce our mystery bird! 才不呢。咱们把这只神秘的小鸟介绍给大家吧！"""]

from . import adventures

def band(n):
 if n<6:return 2+n//3
 return int(adventures.episodes[n-6].split('|',1)[0])

def lessons():
 for episode,text in enumerate(scripts):
  title,*dialog=text.splitlines()
  rows=[]
  for n,s in enumerate(dialog):
   icon,s=s.split(' ',1)
   en,cn=s.rsplit(' ',1)
   scene='park' if icon=='tree' else 'books'
   rows.append(line(scene,icon,'book','talk',en,cn,2-(n+int(episode in (1,3)))%2))
  yield unit(*title.split('|'),rows)
 yield from adventures.lessons()
