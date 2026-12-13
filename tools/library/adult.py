from common import save
from roles import cast
from pathlib import Path
import re
intro="""You're at A. Listen for a change of plan.|你在甲。留意计划有什么变化。
Imagine you need to B. What might get in the way?|想象你要乙。可能会遇到什么阻碍？
Here's a conversation at A. Listen for a specific request.|下面是发生在甲的对话，注意听具体请求。
Someone is trying to B. Listen for two different options.|有人想要乙。留意两个不同的选择。
Picture yourself at A, trying to B.|想象自己在甲，想要乙。"""
questions="""What did the person originally expect at A?|当事人原来在甲有什么预期？
The original plan was C.|最初的计划是丙。
What made it hard to B as planned?|为什么没法按计划乙？
The problem was E.|问题是戊。
Which option did they settle on, C or D?|他们最后选了丙还是丁？
They decided on D instead of C.|他们选择了丁，放弃了丙。
There's one more detail to remember before you B.|要乙之前，还要记住一个细节。
Don't forget to F.|别忘了己。
Try explaining the change to a friend, starting with E.|试着从戊说起，向朋友解释这次变化。
See if you can do it without mentioning D until the very end.|试试看能不能到最后才提到丁。

Let's check the details of that conversation at A.|来核对一下刚才在甲听到的细节。
If you wrote down C, would your notes still be accurate?|如果你记下的是丙，现在还准确吗？
No, you'd need to cross that out and write D.|不准确，你需要划掉它，写上丁。
What reason would you give for changing your notes?|你会怎样解释修改笔记的原因？
The detail to listen for was E.|要留意的细节是戊。
Suppose your friend also wants to B.|假设你的朋友也想乙。
Would you recommend C or D in this situation?|这种情况下，你会建议丙还是丁？
Start by telling your friend about D.|先告诉朋友关于丁的消息。
Then remind your friend to F.|接着提醒朋友己。
Can you put those two ideas together in a single message about A?|能把这两点合成一条关于甲的消息吗？

Which two possibilities did you hear while listening to the conversation at A?|刚才甲的对话中提到了哪两种可能？
You heard both C and D.|你听到了丙和丁。
Only one of those choices will help the person B now.|现在只有其中一个选择能帮当事人乙。
Was it the first suggestion, C?|是最先提到的丙吗？
No, the new arrangement is D.|不是，新的安排是丁。
Listen again in your mind for the cause of the change at A.|在脑海中回想一下甲那次变化的原因。
Did you catch the part about E?|你听到关于戊的部分了吗？
Now imagine the conversation at A has just ended.|现在想象一下，甲的对话刚刚结束。
What action is still needed? Remember to F.|还有什么事要做？记得己。
Try saying that last reminder politely to someone at A.|试着向甲的人礼貌地说出最后那个提醒。

How would you describe the main purpose of the conversation at A?|你会怎样描述甲这段对话的主要目的？
The aim was to B, even though something had changed.|尽管出现了变动，目的仍然是乙。
Which detail explains why C was no longer the best choice?|哪个细节解释了为什么丙不再是最佳选择？
It all came down to E.|关键在于戊。
Think back to the alternative they discussed at A.|回想一下他们在甲讨论的替代方案。
That alternative was D.|替代方案就是丁。
If you were taking a message, would you write C or D?|假如你要记录口信，你会写丙还是丁？
Make sure the final message says D.|最终的口信要写清楚丁。
Add a short note asking the person to F.|再添一句简短的话，请对方己。
Can you read that message aloud as if you were still at A?|你能像还在甲那样大声念出这条消息吗？

Think about the sequence of events at A.|想想甲发生的事情的先后顺序。
At first, everyone was expecting C.|起初，大家预期的是丙。
Then someone mentioned E. What happened next?|接着有人提到戊。下一步发生了什么？
They discussed D as a way to solve the problem.|他们讨论了丁这个解决办法。
Was C still part of the final arrangement?|最后的安排里还包括丙吗？
No, the important thing to remember now is D.|没有，现在要记住的是丁。
What would you say if someone asked how to B?|如果有人问该怎样乙，你会怎么说？
First mention the change from C to D.|先提到从丙变成丁。
Finish by explaining why it's useful to F.|最后说明为什么己有帮助。
Now tell the story of what happened at A in your own words.|现在用自己的话讲讲甲的经历。"""
for j,block in enumerate(Path('tools/library/dialogues.txt').read_text().strip().split('\n\n')):
 header,*dialogue=block.splitlines()
 icon,title,*pairs=header.split('|')
 assert len(pairs)==12,header
 def make(line):
  en,cn=line.split('|')
  en=re.sub(r'\b[A-F]\b',lambda m:pairs[(ord(m.group())-65)*2],en)
  cn=re.sub('(?<!自)[甲乙丙丁戊己]',lambda m:pairs['甲乙丙丁戊己'.index(m.group())*2+1],cn)
  return [en,cn]
 rows=[['talk:'+icon+':0',*make(intro.splitlines()[j%5])]]
 for speaker,line in zip(cast(j,len(dialogue)),dialogue):
  en,cn=line.split('|')
  rows.append(['talk:'+icon+':'+str(speaker),en,cn])
 for n,line in enumerate(questions.split('\n\n')[j%5].splitlines()):
  rows.append(['talk:'+icon+':'+str(3+n%2),*make(line)])
 save(3,j,title,rows)
