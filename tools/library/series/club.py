"""School science club, two self-contained three-part adventures."""
from .base import unit,line

scripts = [
"""气球车 · 没有马达|听出小车的动力来源|balloon
car Mia, we need a car for the school race! 米娅，学校要比赛了，我们得有辆车！
car But Leo, our little car has no motor. 可是利奥，我们的小车没有马达呀。
balloon What if we use a balloon? 我们用气球怎么样？
balloon A balloon? How can it move a car? 气球？它怎么能让车动起来？
balloon Blow it up and let go. 把它吹起来，再松手。
balloon Wow! The air shoots out the back! 哇！空气嗖地从后面喷出来了！
car And the balloon flies forward. 气球就往前飞了。
car Let's put a balloon on our car! 咱们给车装个气球吧！""",
"""气球车 · 爱转弯的车|听出小车偏向哪边|car
balloon Leo, the balloon is on the car. 利奥，气球已经装在车上了。
car Ready, Mia? Let it go! 米娅，准备好了吗？松手吧！
car Oh no! Our car keeps turning left. 哎呀！我们的车总往左拐。
chair It just hit my chair! 它刚撞到我的椅子了！
car Is something wrong with the wheels? 是轮子出问题了吗？
car The wheels are fine. 轮子没问题。
balloon Wait! The balloon points to the side. 等等！气球口朝着侧面呢。
balloon Let's point it straight back. 我们让气球口正对着后面吧。""",
"""气球车 · 最后一英寸|听出比赛结果|balloon
car It's race day at school, Mia! 米娅，今天是学校比赛的日子！
balloon Our balloon points straight back now. 现在我们的气球口正对着后面。
car Three, two, one, go! 三、二、一，出发！
car Look, Leo! Our car is going straight! 快看，利奥！我们的车在走直线！
car It's slowing down near the finish line. 快到终点线时，它慢下来了。
car Come on, little car! Just one more inch! 加油，小车！就差一英寸了！
car We made it! 我们冲线了！
balloon And all we needed was a little air. 而我们只用了一点点空气。""",
"""校园电台 · 神秘的哨声|辨认录音中的异常声音|whistle
clock Leo, I found something odd in our school radio recording. 利奥，我发现咱们校园电台的录音里有个怪声音。
bird You mean that high whistle in the background, Mia? 米娅，你是说背景里那声尖锐的哨音吗？
bird Exactly. I thought it was a bird at first. 对。我一开始以为是只鸟。
clock But it starts at noon every single day. 可它每天都在正午响起。
book That's when we record our show in the library. 那正是我们在图书馆录节目的时候。
tree Do you ever hear it outside? 你在外面听过这个声音吗？
tree Good question. Let's record outside tomorrow. 问得好。明天咱们去外面录吧。
clock I'll meet you in the courtyard just before noon. 我快到中午时去院子里找你。""",
"""校园电台 · 两段录音|比较室内外的线索|recording
clock It's noon, Mia. Can you hear the whistle from the courtyard? 中午了，米娅。你在院子里听得见哨声吗？
bird No, just a few birds and the kids at lunch. 听不见，只有几只鸟的叫声和孩子们吃午饭的声音。
book Let's check the recording we made inside the library. 我们听听在图书馆里录的那段。
book There's the whistle again! 哨声又出现了！
clock What happens inside the library at noon? 正午时分，图书馆里会发生什么？
windmill The fan by the window turns on. 窗边的风扇会启动。
bottle And there's an empty bottle right in front of it. 而且风扇正前方有个空瓶子。
bottle I think we just found our next experiment. 我想我们知道下一个实验该做什么了。""",
"""校园电台 · 会唱歌的瓶子|听出实验怎样验证猜想|bottle
bottle Mia, let's test our idea about the whistle in the library. 米娅，来验证一下我们对图书馆哨声的猜想吧。
windmill The fan is on, and I can hear the whistle. 风扇开着，我能听见哨声。
bottle Try moving the bottle away from the fan. 把瓶子从风扇前面移开试试。
bottle The sound is gone! 声音消失了！
bottle Now put the bottle back in the same spot. 现在把瓶子放回原位。
windmill There's the whistle! The air blows across the top of the bottle. 哨声又来了！气流吹过了瓶口。
book Should we cut that sound from our radio show? 要把那个声音从电台节目里剪掉吗？
bottle No, Leo. Let's tell everyone how we solved the mystery! 别剪，利奥。咱们给大家讲讲是怎么破案的吧！"""]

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
