function el(id){return document.getElementById(id)}
var a=el('audio'),ages=document.querySelectorAll('nav button'),panel=el('panel');
var state={},one=false,mode=0,showing='',last=0,current=-1,frameTimer=0,goal=0,remaining=0,rounds=0,finished=false;
state=readChild();
el('profile').textContent=children[child]+' ▾';
el('profile').setAttribute('aria-label',children[child]+' · 孩子档案与家长报告');
el('profile').onclick=profileMenu;
var i=catalog[state.lesson]?Number(state.lesson):0,page=0;
var listened=0,pending={},cache=[],resumeAt=0;
state.resume=state.resume||{};
state.words=state.words||{};
state.recent=state.recent||[0,3,6,9];
function group(k){return catalog[k][4]}
function queue(k){return groups[group(k)]}
var stages=['起步','进阶','挑战'],buttons=document.querySelectorAll('#path button');
function level(k){return catalog[k][5]}
function stageStart(g,s){
 var q=groups[g];for(var n=0;n<q.length;n++)if(level(q[n])==s)return q[n];
 return q[0]
}
function showPath(){
 for(var j=0;j<3;j++){
  buttons[j].className=level(i)==j?'on':'';
  buttons[j].setAttribute('aria-pressed',level(i)==j?'true':'false');
  var best=(state.checks||{})[group(i)*3+j];
  buttons[j].textContent=stages[j]+(best==null?'':' '+best+'/3')
 }
}
for(var s=0;s<3;s++)(function(t){
 buttons[t].onclick=function(){
  note('');select(stageStart(group(i),t),true);playerFocus()
 }
})(s);
// Stable daily rotation within the current level, independent of the device clock time.
el('daily').onclick=function(){
 var list=playableCourses(queue(i)),available=[];
 for(var n=0;n<list.length;n++)if(list[n]>=102&&level(list[n])==level(i))available.push(list[n]);
 if(!available.length){note('本阶段没有可用的今日课，试试听专辑。');return}
 var k=available[studyDay()%available.length];
 select(k,true,false,state.resume[k]||0);playerFocus();note('今日课 · '+tasks[k][0])
};
function position(k){return queue(k).indexOf(k)}
function registerLesson(k,rows,bank){
 delete pending[k];
 if(!lessons[k])cache.push(k);
 lessons[k]=rows;
 timings[0][k]=bank[0];
 while(cache.length>4){
  var old=cache.shift();
  if(old==i)cache.push(old);else{
   delete lessons[old];
   delete timings[0][old]
  }
 }
 if(k==i){current=-1;restore();paint();if(reading&&narrating)readLine()}
}
function fetchText(k){
 if(lessons[k]||pending[k])return;
 var tag=document.createElement('script');pending[k]=true;
 tag.src='library/'+catalog[k][1]+'.js';
 tag.onload=function(){tag.parentNode.removeChild(tag)};
 tag.onerror=function(){delete pending[k];tag.parentNode.removeChild(tag);if(k==i){if(reading)pauseLesson();note('字幕加载失败，重新选择本课可重试')}};
 document.body.appendChild(tag)
}
function restore(){
 if(reading||!resumeAt||!timeline()||a.readyState<1)return;
 var m=timeline();
 try{a.currentTime=m[Math.min(resumeAt,m.length-2)];resumeAt=0;last=a.currentTime}catch(e){}
}
a.onloadedmetadata=restore;
function bookmark(){return state.album!=null?state.storyResume:state.resume}
function remember(){
 if(current>=0&&!resumeAt&&(reading||!a.ended))bookmark()[i]=current;
 save()
}
function jump(by){
 var m=timeline();if(!m)return;
 if(reading){seekLine(Math.min(m.length-2,Math.max(0,current+by)));return}
 if(a.readyState<1){resumeAt=Math.min(m.length-2,Math.max(0,current+by));a.preload='auto';a.load();return}
 var n=Math.min(m.length-2,Math.max(0,current+by));
 a.currentTime=m[n];last=m[n];syncStory();remember()
}
el('back').onclick=function(){jump(-1)};el('forward').onclick=function(){jump(1)};

var modes=['通勤','睡前','运动'];
delete state.accent;
state.days=state.days||{};
state.votes=state.votes||{};
state.abilities=state.abilities||[1,1,1,1];state.level=state.abilities[group(i)];

function note(s){el('notice').textContent=s}
function day(offset){
 var d=new Date();d.setDate(d.getDate()-offset);
 return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()
}
function progress(){
 var total=0,known=0,j,max=1,html='';
 for(j in state.days)total+=state.days[j];
 for(j in state.votes)if(state.votes[j]>=.7)known++;
 for(j=0;j<7;j++)max=Math.max(max,state.days[day(j)]||0);
 for(j=6;j>=0;j--){
  var n=state.days[day(j)]||0;
  html+='<div>'+duration(n)+'<i style="height:'+Math.max(2,Math.round(60*n/max))+'px"></i>'+(j?day(j).split('-')[2]+'日':'今天')+'</div>'
 }
 return familyReport()+'本组到期词 '+dueWords(group(i)).length+' 个 · 累计听了 '+duration(total)+' · 自评听懂 '+known+' / '+catalog.length+' 课<div class="chart">'+html+'</div><p>近七天听力时长 · 数据只保存在这台设备</p>'
}
function duration(s){if(s>=3600)return Math.floor(s/3600)+'小时'+Math.floor(s%3600/60)+'分';return s>=60?Math.floor(s/60)+'分'+Math.floor(s%60)+'秒':Math.floor(s)+'秒'}
function closePanel(){if(showing=='practice')leaveReview(true);panel.hidden=true;panel.innerHTML='';if(showing)el(showing).focus();showing=''}
function menu(id,names,selected,change,hint,report){
 if(showing=='practice')closePanel();
 if(showing==id){closePanel();return}
 showing=id;panel.setAttribute('data-menu',id);panel.hidden=false;panel.innerHTML=id=='stats'||report?progress():'';resetMap();
 function add(name,k){
  var b=document.createElement('button');b.textContent=name;
  var part=id=='longPlay'||(id=='chapters'&&!!sections[i]);
  if((id=='albums'||part)&&k>=0){
   var info=name.split('\n'),details=document.createElement('small');
   b.textContent=info[0];details.textContent=info.slice(1).join('\n');b.appendChild(details)
  }
  b.className=(selected==k?'on':'')+(part&&k>=0?' part':'');
  b.onclick=function(){closePanel();if(k>=0)change(k)};panel.appendChild(b)
 }
 for(var j=0;j<names.length;j++)add(names[j],j);
 add('收起',-1);
 if(hint){var p=document.createElement('p');p.textContent=hint;panel.appendChild(p)}
 (panel.querySelector('button.on')||panel.querySelector('button')).focus();
 if(report||id=='stats')panel.scrollTop=0
}
el('stats').onclick=function(){menu('stats',[])};
function sourceFor(k){return k<12?k+'.mp3':k>=536?'listen/'+catalog[k][1]+'.mp3':'library/us/'+catalog[k][1]+'.mp3'}
// Use the same MP3 and cue boundaries. A separate audio element leaves lesson
// playback position, the practice timer and the automatic queue untouched.
var preview=el('preview'),reviewResume=false,reviewStop=0,reviewEnd=0;
function leaveReview(resume){
 panel.className='';
 panel.removeAttribute('role');
 panel.removeAttribute('aria-label');
 clearTimeout(reviewStop);speech.stop();preview.pause();preview.onloadedmetadata=null;
 preview.onplaying=preview.ontimeupdate=preview.onended=preview.onerror=null;
 preview.removeAttribute('src');preview.load();
 if(resume&&reviewResume)start();
 reviewResume=false
}
el('practice').onclick=function(){
 if(showing=='practice'){closePanel();return}
 if(showing)closePanel();
 reviewResume=!lessonPaused();pauseLesson();
 showing='practice';panel.hidden=false;panel.className='review';
 panel.setAttribute('role','dialog');panel.setAttribute('aria-label','听词练习');
 var task,clip,serial=0,card,queue;
 panel.innerHTML='<section><small></small><p role="status"></p><button>听本课</button><button>换个场景听</button><button>看答案</button><button>返回正课</button><div hidden></div><button id="forgot" hidden>还没听懂</button><button id="knew" class="on" hidden>听懂了</button><button id="another" hidden></button></section>';

 var status=panel.querySelector('p'),buttons=panel.querySelectorAll('button'),answer=panel.querySelector('div');
 function openWord(k){
  card=k;task=tasks[k];queue=dueWords(group(i));
  panel.querySelector('small').textContent=(queue.length&&k==queue[0].k?'到期复习 · '+queue.length+' 词 · ':'')+task[0];
  buttons[0].textContent=k==i?'听本课':'听第一句';
  buttons[2].textContent='看答案';buttons[2].disabled=false;
  answer.hidden=buttons[4].hidden=buttons[5].hidden=true;
  buttons[6].hidden=k==i&&(!queue.length||queue[0].k==i);
  buttons[6].textContent=k==i?'返回到期复习':'练本课';
  buttons[6].onclick=function(){openWord(k==i?queue[0].k:i)};
  buttons[0].focus();listen(0)
 }
 function rate(known){
  serial++;clearTimeout(reviewStop);speech.stop();preview.pause();preview.onloadedmetadata=null;
  var wait=rateWord(card,known);
  buttons[4].hidden=buttons[5].hidden=true;
  buttons[2].disabled=true;
  queue=dueWords(group(i));
  status.textContent=wait+' 天后再听 · '+(queue.length?'还剩 '+queue.length+' 个到期词':'本组今日复习已完成');
  buttons[6].hidden=!queue.length&&card==i;
  buttons[6].textContent=queue.length?'复习下一个':'练本课';
  buttons[6].onclick=function(){openWord(queue.length?queue[0].k:i)};
  (buttons[6].hidden?buttons[3]:buttons[6]).focus()
 }
 buttons[4].onclick=function(){rate(false)};
 buttons[5].onclick=function(){rate(true)};
 function listen(n){
  var turn=++serial;
  clearTimeout(reviewStop);speech.stop();preview.pause();clip=task[n+2];
  for(var j=0;j<2;j++)buttons[j].className=n==j?'on':'';
  status.textContent='找出两句中相同的词 · '+catalog[clip[0]][0];
  function end(){
   if(turn!=serial||showing!='practice')return;
   clearTimeout(reviewStop);speech.stop();preview.pause();status.textContent=n?'听出来了吗？可以再听一遍。':'再听另一个场景，找出共同的词。'
  }
  function schedule(){
   clearTimeout(reviewStop);
   if(preview.paused||preview.seeking)return;
   var left=reviewEnd-preview.currentTime;
   if(left<=.025)end();else reviewStop=setTimeout(schedule,Math.max(20,left*1000))
  }
  function fail(){if(turn==serial&&showing=='practice')status.textContent='片段暂时无法播放，请重试。'}
  if(useSpeech(recordedClip(clip[0]),clip[0]>=536)){
   preview.onloadedmetadata=null;
   speech.speak(clip[3],0,1,{end:end,error:function(){
    if(recordedClip(clip[0]))playClip();
    else status.textContent=missingVoice
   }});
   return
  }
  playClip();
  function playClip(){
  preview.onerror=fail;preview.onended=end;
  preview.ontimeupdate=preview.onplaying=schedule;
  reviewEnd=clip[2];
  preview.onloadedmetadata=function(){
   preview.currentTime=clip[1];var promise=preview.play();if(promise&&promise.catch)promise.catch(fail)
  };
  preview.src=sourceFor(clip[0]);preview.load()
  }
 }
 buttons[0].onclick=function(){listen(0)};
 buttons[1].onclick=function(){listen(1)};
 buttons[2].onclick=function(){
  answer.hidden=!answer.hidden;buttons[4].hidden=buttons[5].hidden=answer.hidden;
  this.textContent=answer.hidden?'看答案':'藏起答案';
  answer.textContent=task[1]+'\n'+task[2][3]+'　'+task[2][4]+'\n'+task[3][3]+'　'+task[3][4]
 };
 buttons[3].onclick=function(){closePanel()};
 queue=dueWords(group(i));openWord(queue.length?queue[0].k:i)
};
function timer(min){
 goal=min;remaining=Math.max(0,min*60);rounds=min==-2?1:min==-1?listeningQueue().length:0;
 el('timer').textContent=min==-2?'本集后停':rounds?'仅听一轮':min?min+' 分钟':'定时';
 if(min)one=false;
 el('repeat').textContent=one?'单课循环':'列表循环'
}
function finish(){
 finished=true;timer(0);pauseLesson();save();note('已按定时停止。')
}
function groupLength(){
 var q=queue(i),sum=0;
 for(var n=0;n<q.length;n++)sum+=catalog[q[n]][2][0];
 return duration(Math.round(sum/rate()))
}
function showLength(){
 el('groupTitle').textContent=queue(i).length+' 课';
 el('length').textContent='共约 '+groupLength()
}
el('timer').onclick=function(){
 var g=group(i),mins=[2,5,10,15][g];
 menu('timer',['只听一轮',mins+' 分钟','30 分钟','取消定时','本集播完停止'],goal&&goal!=20?[-1,mins,30,0,-2].indexOf(goal):-2,function(k){
  timer([-1,mins,30,0,-2][k]);note(k==4?'本集播完自动停止':k==3?'已取消定时':k?'按实际播放计时，听完当前句再停':'从本课开始，每课听一次');
  if(k==0)select(i,true,true,0,state.album);else if(k!=3&&lessonPaused())start()
 },'当前列表共 '+listeningQueue().length+' 集。按实际播放时间计时，暂停时不计时。')
};
function rate(){return mode==1&&state.normal?1:[1,.88,1.12][mode]}
function speed(){
 try{a.playbackRate=rate()}catch(e){}
 el('normal').hidden=mode!=1;el('normal').textContent=state.normal?'睡前慢速':'睡前原速'
}
el('normal').onclick=function(){state.normal=!state.normal;speed();showLength();save()};
el('mode').onclick=function(){menu('mode',modes,mode,function(k){
 mode=k;document.body.className=['','night','sport'][k];el('mode').textContent=modes[k]+' ▾';
 speed();showLength();if(k==1){timer(20);el('timer').textContent='20 分钟后停'}else timer(0);paint()
},'通勤正常连播 · 睡前暗屏，可选原速，20 分钟停 · 运动加速，大播放键')};
function syncStory(){
 var bank=timeline(),time=reading?speechTime(bank):a.currentTime,n=Math.max(0,current);
 if(!bank||!lessons[i])return;
 if(resumeAt&&bank[resumeAt])time=bank[resumeAt];
 while(n>0&&time<bank[n])n--;
 while(n<bank.length-2&&time>=bank[n+1])n++;
 var row=lessons[i][1+n+(cut()?cut()[0]:0)];
 if(current!=n){
  current=n;
  var role=speakers[i]?Number(speakers[i].charAt(n)):0;
  if(row[0].indexOf('lab:')===0)role=+row[0].split(':')[5];
  if(row[0].indexOf('talk:')===0)role=+row[0].split(':')[2];
  var tag=i>=526&&role?(role==1?'米娅':'利奥'):role==1?'对话 A':role==2?'对话 B':role>=3?'复盘':i>=536?'旁白':stages[level(i)];
  el('title').textContent=lessons[i][0]+' · '+(sections[i]?(i>=642?'段落 '+partTitle(i,n).split(' ')[0]:partTitle(i,n)):tag)+' · '+(n+1)+'/'+(bank.length-1);
  el('fill').style.width=((n+1)/(bank.length-1)*100)+'%';
  el('en').textContent=row[1];el('cn').textContent=(i>=642&&!lineCaptions[i]?'本段 · ':'')+row[2];
  el('en').className=row[1].length>82?'long extended':row[1].length>38?'long':''
 }
 if(!state.off&&!document.hidden&&window.storyFrame){
  var t=Math.min(.999,Math.max(0,(time-bank[n])/(bank[n+1]-bank[n])));
  storyFrame(i,row[0],window.storyRate&&mode!=1?t:.76,n)
 }
}
function paint(){
 clearInterval(frameTimer);frameTimer=0;
 if(state.off)window.theater.hide();
 el('visual').textContent=state.off?'纯听 · 开':'画面 · 开';
 document.querySelector('aside').style.display=state.off?'none':'';
 document.querySelector('main').className=state.off?'audioOnly':'';
 document.querySelector('article').className=state.off?'listen':'';
 syncStory();
 if((reading?narrating&&lineStart:!a.paused&&a.readyState>=3)&&!document.hidden&&!state.off&&mode!=1&&window.storyRate)
  frameTimer=setInterval(syncStory,Math.round(1000/window.storyRate));
 else if(reading&&narrating&&lineStart&&readingSpan&&!document.hidden)
  frameTimer=setInterval(syncStory,170)
}
document.addEventListener('visibilitychange',function(){if(document.hidden)remember();else showDue();paint()});
function playLabel(){return resumeAt||bookmark()[i]||(reading?lineIndex>0:a.currentTime>0&&!a.ended)?'▶ 继续听':'▶ 开始听'}
function start(){if(reading){beginReading();return}var r=a.play();if(r&&r.catch)r.catch(function(e){if(e.name!='AbortError')el('play').textContent=e.name=='NotAllowedError'?playLabel():'▶ 重试'})}
function renderPage(num){
 resetMap();
 var q=queue(i),pages=Math.ceil(q.length/6),root=el('courses');
 page=(num+pages)%pages;root.innerHTML='';
 for(var j=page*6;j<Math.min(q.length,(page+1)*6);j++)(function(n){
  var k=q[n],b=document.createElement('button'),d=Math.round(catalog[k][2][0]);
  b.innerHTML='<b>'+(n<9?'0':'')+(n+1)+'</b><span>'+catalog[k][0]+'</span><small>'+stages[level(k)]+' · '+contentType(k)+'<br>'+Math.floor(d/60)+':'+('0'+d%60).slice(-2)+'</small>';
  if(k==i)b.className='on';
  b.onclick=function(){note('');select(k,true,false,0);playerFocus()};
  root.appendChild(b)
 })(j);
 el('page').textContent=(page+1)+' / '+pages
}
el('earlier').onclick=function(){renderPage(page-1);el('courses').firstChild.focus()};
el('later').onclick=function(){renderPage(page+1);el('courses').firstChild.focus()};
function select(k,run,planned,from,album){
 if(showing=='practice'){reviewResume=false;closePanel()}
 if(!planned&&rounds){timer(0);note('已切换内容，原定的按集停止已取消')}
 if(k!=i)remember();
 if(reading){speech.stop();narrating=false}else if(!a.paused)a.pause();
 current=-1;resumeAt=from||0;listened=0;
 state.album=album==null?null:album;
 if(state.album==null)state.lastTraining=k;
 else{
  state.lists[group(k)]=state.album;state.home[group(k)]=k;state.lastFamily=k;
  if(!planned&&albums[state.album])state.visits[state.album]=(state.visits[state.album]||0)+1
 }
 var g=group(k);i=k;
 if(!planned&&album=='today'&&!goal){
  var todayList=listeningQueue();
  timer(-1);rounds=todayList.length-todayList.indexOf(i)
 }
 state.lesson=k;state.recent[g]=k;state.level=state.abilities[g];save();last=0;
 heard=0;tracked=false;showDue();showPath();el('title').textContent=catalog[k][0];el('en').textContent='';el('cn').textContent='';
 el('fill').style.width='0%';
 if(window.invalidateStory)window.invalidateStory();
 fetchText(k);
 loadSound();
 speed();showLength();showFamily();mediaTitle();

 for(var j=0;j<4;j++)ages[j].className=j==g?'on':'';
 var cards=el('courses');
 if(planned&&cards.contains(document.activeElement)){
  for(j=0;j<cards.children.length;j++)cards.children[j].className=queue(i)[page*6+j]==i?'on':''
 }else renderPage(Math.floor(position(k)/6));
 el('play').textContent=playLabel();if(run)start();
 paint()
}
function step(n,planned){
 var q=listeningQueue(),p=q.indexOf(i);
 if(n==0){select(i,true,planned,0,state.album);return}
 if(p<0){
  // A changed saved list must never fall through to the exercise queue.
  if(state.album!=null){pickAlbum(group(i));return}
  if(!q.length){note(missingVoice);return}
  var all=queue(i),pos=position(i);
  do{pos=(pos+n+all.length)%all.length}while(q.indexOf(all[pos])<0);
  select(all[pos],true,planned);return
 }
 var sequel=n>0?continueVolume(state.album,i):null;
 if(sequel!==null){select(albums[sequel][1][0],true,planned,0,sequel);return}
 select(q[(p+q.length+n)%q.length],true,planned,0,state.album)
}
function difficulty(k){return catalog[k][6]}
function vote(score){
 if(state.album!=null){
  var entry=albums[albumFor(i,state.album)];
  state.votes[i]=score;
  state.storyLevel[group(i)]=entry[4]+(score==0?-1:score==1?1:0);save();
  note(state.manual?'反馈已记录，继续听本集。':'反馈已记录，下一次“听点新的”会参考这次选择。');
  return
 }
 var here=difficulty(i);
 // Anchor the estimate to the exercise just heard, including manual course changes.
 var estimate=.75*here+.25*state.level;
 state.level=Math.max(0,Math.min(3,estimate+(score==0?-.32:score==1 ? .36:.09)));
 state.abilities[group(i)]=state.level;state.votes[i]=score;save();
 if(!state.manual){
  var k=recommend(score);
  if(k==i){
   select(i,true,true);note('可以接着重听本课。');return
  }
  select(k,true);note('已选'+stages[level(k)]+'课「'+catalog[k][0]+'」')
 }else note('已记录本课反馈')
}
function recommend(score){
 var q=queue(i),pos=position(i),target=state.level,dir=score==0?-1:1;
 var best=-Infinity,k=i,local=localReady(),considered=0,limit=score==.7?1:3;
 for(var j=pos+dir;j>=0&&j<q.length&&considered<limit;j+=dir){
  var candidate=q[j];
  if(!local&&!recordedClip(candidate))continue;
  considered++;
  var value=-Math.abs(difficulty(candidate)-target)-(state.votes[candidate]!=null ? .08:0);
  if(value>best){best=value;k=candidate}
 }
 return k
}
el('hard').onclick=function(){vote(0)};el('fit').onclick=function(){vote(.7)};el('easy').onclick=function(){vote(1)};
function autoLabel(){el('auto').textContent='智能推荐 · '+(state.manual?'关':'开')}
el('auto').onclick=function(){state.manual=!state.manual;save();autoLabel();note(state.manual?'按课程顺序播放':'根据反馈推荐下一张专辑或练习课')};
for(var j=0;j<4;j++)(function(k){
 ages[k].onclick=function(){resumeFamily(k)}
})(j);
a.ontimeupdate=function(){
 if(reading)return;
 var prev=last,delta=a.currentTime-last;last=a.currentTime;
 var marks=timeline();
 if(delta>0&&!a.seeking){
  listened+=delta;
  var track=cut();if(!track||track[1])hearWord(i,prev,last,track&&track[1]);
  if(goal>0){
   remaining-=delta/(a.playbackRate||1);
   if(marks&&remaining<=0)for(var j=1;j<marks.length;j++)if(prev<marks[j]-.21&&last>=marks[j]-.21){finish();break}
  }
  var key=day(0);state.days[key]=(state.days[key]||0)+delta/(a.playbackRate||1);
  if(Math.floor(last/5)!=Math.floor(prev/5)){syncStory();remember()}
 }
 if(!frameTimer||a.paused||a.seeking)syncStory()
};
a.onended=function(){if(!reading)completeLesson()};
function completeLesson(){
 bookmark()[i]=0;markFinished();save();if(finished)return;
 if((rounds&&!--rounds)||(goal>0&&remaining<=0)){showFamily();finish();return}
 // The episode ended. Do not save its last subtitle again while switching queues.
 current=-1;note('');step(one?0:1,true)
};
a.onseeking=function(){if(!reading)last=a.currentTime};
a.onseeked=function(){if(reading)return;last=a.currentTime;syncStory()};
a.onplaying=paint;
a.onwaiting=function(){clearInterval(frameTimer);frameTimer=0};
a.onplay=function(){if(reading||a.paused)return;finished=false;if(el('notice').textContent.indexOf('已按定时停止')===0)note('');el('play').textContent='Ⅱ 暂停';speed()};
a.onpause=function(){if(reading)return;clearInterval(frameTimer);frameTimer=0;remember();if(a.paused)el('play').textContent=playLabel()};
a.onerror=function(){if(reading)return;note('音频暂时无法播放，请重试');el('play').textContent='▶ 重试'};
el('play').onclick=function(){if(showing=='practice'){reviewResume=false;closePanel()}if(lessonPaused()){if(!reading&&a.error)a.load();start()}else pauseLesson()};
el('prev').onclick=function(){step(-1)};el('next').onclick=function(){step(1)};
el('repeat').onclick=function(){if(rounds)timer(0);one=!one;this.textContent=one?'单课循环':'列表循环'};
el('visual').onclick=function(){state.off=!state.off;
 if(state.off&&needsPicture(i)){
  note('本集建议看图，下一集起跳过看图练习。')
 }else note('');
 if(goal==-1)timer(-1);
 save();showFamily();paint()};
function subtitles(){
 var k=state.subtitle||0;
 el('caption').textContent=['双语字幕','英文字幕','隐藏字幕'][k];
 el('cn').style.visibility=k==0?'visible':'hidden';
 el('en').style.visibility=k==2?'hidden':'visible';
 el('en').setAttribute('aria-hidden',k==2?'true':'false')
}
el('caption').onclick=function(){state.subtitle=((state.subtitle||0)+1)%3;save();subtitles()};
subtitles();
// Group by visual row. Use horizontal centres only within adjacent rows.
function playerFocus(){
 el('play').focus();
 window.scrollTo(0,0)
}
function toggleArea(button,id,open){
 el(id).hidden=!open;el(button).setAttribute('aria-expanded',String(open));resetMap()
}
el('settings').onclick=function(){
 var open=el('preferences').hidden;
 toggleArea('settings','preferences',open);
 if(open)el('mode').focus()
};
el('browse').onclick=function(){
 var open=el('study').hidden;
 toggleArea('browse','study',open);
 if(!open){playerFocus();return}
 (el('courses').querySelector('.on')||el('courses').firstChild).focus();
 el('study').scrollIntoView(true)
};
var focusMap;
function resetMap(){focusMap=null}
window.addEventListener('resize',resetMap);
document.addEventListener('click',resetMap,true);
function remoteMove(k){
 var quiz=!el('quiz').hidden,root=quiz?el('quiz'):showing?panel:document.querySelector('main');
 var active=document.activeElement,rows=[],row,here,j;
 if(focusMap&&focusMap.root===root&&focusMap.current===active){
  rows=focusMap.rows;here=focusMap.item
 }else{
  var all=root.querySelectorAll('button:not([disabled]),a');
  for(j=0;j<all.length;j++){
   var b=all[j],r=b.getBoundingClientRect();if(!r.width)continue;
   var y=(r.top+r.bottom)/2;
   if(!row||Math.abs(row.y-y)>Math.min(r.height,row.height)*.55){
    row={y:y,height:r.height,items:[]};rows.push(row)
   }
   var item={node:b,x:(r.left+r.right)/2,index:rows.length-1};
   row.items.push(item);if(b===active)here=item
  }
 }
 if(!rows.length)return;
 if(!here){(quiz||showing?rows[0].items[0].node:el('play')).focus();return}
 var horizontal=k==37||k==39,sign=k<=38?-1:1;
 row=rows[here.index+(horizontal?0:sign)];if(!row)return;
 var best=Infinity,target;
 for(j=0;j<row.items.length;j++){
  var dx=row.items[j].x-here.x;
  if(horizontal&&dx*sign<=0)continue;
  if(Math.abs(dx)<best){best=Math.abs(dx);target=row.items[j]}
 }
 if(!target)return;
 focusMap={root:root,rows:rows,current:target.node,item:target};
 target=target.node;target.focus();
 if(showing){
  var box=panel.getBoundingClientRect(),cell=target.getBoundingClientRect();
  if(cell.bottom>box.bottom-8)panel.scrollTop+=cell.bottom-box.bottom+8;
  else if(cell.top<box.top+8)panel.scrollTop+=cell.top-box.top-8
 }else if(!quiz){
  var rect=target.getBoundingClientRect(),pad=Math.round(innerHeight*.08);
  if(rect.bottom>innerHeight-pad)window.scrollBy(0,rect.bottom-innerHeight+pad);
  else if(rect.top<pad)window.scrollBy(0,rect.top-pad)
 }
}
var lastMove=0;
document.onkeydown=function(e){
 var k=e.keyCode,active=document.activeElement,quiz=!el('quiz').hidden;
 var back=k==27||k==4||k==461||k==10009||k==8||e.key=='BrowserBack';
 var ok=k==13||k==23||k==66||e.key=='Select';
 // Native Android keycodes as well as standard MediaSession keyboard events.
 if(k==85)k=179;
 if(k==87)k=176;
 if(k==88)k=177;
 var media=k==126||k==127||k==179||e.key=='MediaPlayPause'||e.key=='MediaPlay'||e.key=='MediaPause'||k==176||k==177||e.key=='MediaTrackNext'||e.key=='MediaTrackPrevious';
 if(showing&&!quiz&&(k==33||k==34||k==92||k==93||k==36||k==35)){
  e.preventDefault();
  var links=panel.querySelectorAll('button:not([hidden]):not([disabled])');
  if(!links.length)return;
  var pos=Array.prototype.indexOf.call(links,active);
  var dst=k==36?0:k==35?links.length-1:pos+((k==33||k==92)?-6:6);
  links[Math.max(0,Math.min(links.length-1,dst))].focus();
  resetMap();return
 }
 if(k==9&&showing){
  e.preventDefault();var opts=panel.querySelectorAll('button:not([hidden]):not([disabled])');
  opts[(Array.prototype.indexOf.call(opts,active)+(e.shiftKey?opts.length-1:1))%opts.length].focus();return
 }
 if(k>=19&&k<=22)k=[38,40,37,39][k-19];
 if(k>=37&&k<=40){
  e.preventDefault();var now=Date.now();if(e.repeat&&now-lastMove<115)return;
  lastMove=now;remoteMove(k);return
 }
 if(back&&!quiz&&!showing&&active===el('play')&&!window.pageYOffset&&el('study').hidden&&el('preferences').hidden)return;
 if(!ok&&!back&&!media)return;
 e.preventDefault();if(e.repeat)return;
 if(back){
  if(quiz)el('exitQuiz').click();else if(showing)closePanel();else{
   toggleArea('settings','preferences',false);toggleArea('browse','study',false);playerFocus()
  }
 }else if(media){
  if(quiz||showing=='practice')return;
  if(k==176||e.key=='MediaTrackNext')step(1);
  else if(k==177||e.key=='MediaTrackPrevious')step(-1);
  else if(k==126||e.key=='MediaPlay')start();else if(k==127||e.key=='MediaPause')pauseLesson();else el('play').click()
 }else if(active===document.body)(quiz?el('listenAgain'):showing?panel.querySelector('button'):el('play')).click();
 else active.click()
};
el('voice').onclick=voiceMenu;
window.addEventListener('pagehide',remember);
window.addEventListener('pagehide',function(){if(reading)pauseLesson();speech.stop()});
// Guide links enter a specific exercise regardless of the previous resume point.
var exercise={'#blanket':[20,49],'#picnic':[38,0],'#coins':[53,0],'#platform':[72,0]}[location.hash];
initFamily();autoLabel();window.theater.init();
var film={'#bunny':films[0],'#kitten':films[1],'#race':films[2],'#radio':films[3],
 '#bear':10,'#pets':1,'#school':5,'#trip':7,'#science':2,'#sound':3,
 '#out':8,'#duck':9,'#farm':11,'#goodnight':12,'#post':13,'#cafe':14,
 '#beach':15,'#repair':16,'#map':17,'#kite':18,'#bridge':19,
 '#morning':30,'#forest':34,'#space':38,'#campus':42,
 '#hello':31,'#woods':33,'#dino':35,'#kitchen':37,'#bay':41,'#friends':43}[location.hash];
if(film!=null){
 if(history.replaceState)try{history.replaceState(null,'',location.href.split('#')[0])}catch(e){}
 state.off=false;pickAlbum(film)
}
else if(exercise)select(exercise[0],true,false,exercise[1]);
else select(i,true,false,storyPosition(i),state.album);
if(innerWidth>innerHeight)playerFocus()
