function el(id){return document.getElementById(id)}
var a=el('audio'),ages=document.querySelectorAll('nav button'),panel=el('panel');
var state={},one=false,mode=0,showing='',last=0,current=-1,frameTimer=0,goal=0,remaining=0,rounds=0,finished=false;
try{state=JSON.parse(localStorage.momo||'{}');if(state.lesson==null)state.lesson=Number(localStorage.lesson)}catch(e){}
var i=catalog[state.lesson]?Number(state.lesson):0,page=0;
var pending={},cache=[],resumeAt=0;
state.resume=state.resume||{};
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
  note('');select(stageStart(group(i),t),true);el('play').focus()
 }
})(s);
function position(k){return queue(k).indexOf(k)}
function registerLesson(k,rows,bank){
 delete pending[k];
 if(!lessons[k])cache.push(k);
 lessons[k]=rows;
 for(var j=0;j<4;j++)timings[j][k]=bank[j];
 if(cache.length>4){
  var old=cache.shift();
  if(old==i)cache.push(old);else{
   delete lessons[old];
   for(j=0;j<4;j++)delete timings[j][old]
  }
 }
 if(k==i){current=-1;restore();paint()}
}
function fetchText(k){
 if(lessons[k]||pending[k])return;
 var tag=document.createElement('script');pending[k]=true;
 tag.src='library/'+catalog[k][1]+'.js';
 tag.onload=function(){tag.parentNode.removeChild(tag)};
 tag.onerror=function(){delete pending[k];tag.parentNode.removeChild(tag);if(k==i)note('字幕加载失败，重新选择本课可重试')};
 document.body.appendChild(tag)
}
function restore(){
 if(!resumeAt||!timings[state.accent][i]||a.readyState<1)return;
 var m=timings[state.accent][i];
 try{a.currentTime=m[Math.min(resumeAt,m.length-2)];resumeAt=0;last=a.currentTime}catch(e){}
}
a.onloadedmetadata=restore;
function remember(){
 if(current>=0&&!resumeAt&&!a.ended)state.resume[i]=current;
 save()
}
function jump(by){
 var m=timings[state.accent][i];if(!m)return;
 if(a.readyState<1){resumeAt=Math.min(m.length-2,Math.max(0,current+by));a.preload='auto';a.load();return}
 var n=Math.min(m.length-2,Math.max(0,current+by));
 a.currentTime=m[n];last=m[n];syncStory();remember()
}
el('back').onclick=function(){jump(-1)};el('forward').onclick=function(){jump(1)};

var labels=['美音','英音','澳音','印度英语'],folders=['','p225/','p374/','p248/'],modes=['通勤','睡前','运动'];
state.accent=state.accent||0;
state.days=state.days||{};
state.votes=state.votes||{};
state.abilities=state.abilities||[1,1,1,1];state.level=state.abilities[group(i)];
function save(){try{localStorage.momo=JSON.stringify(state)}catch(e){}}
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
 return '累计听了 '+duration(total)+' · 自评听懂 '+known+' / '+catalog.length+' 课<div class="chart">'+html+'</div><p>近七天听力时长 · 数据只保存在这台设备</p>'
}
function duration(s){return s>=60?Math.floor(s/60)+'分'+Math.floor(s%60)+'秒':Math.floor(s)+'秒'}
function closePanel(){panel.hidden=true;panel.innerHTML='';if(showing)el(showing).focus();showing=''}
function menu(id,names,selected,change,hint){
 if(showing==id){closePanel();return}
 showing=id;panel.hidden=false;panel.innerHTML=id=='stats'?progress():'';
 function add(name,k){
  var b=document.createElement('button');b.textContent=name;b.className=selected==k?'on':'';
  b.onclick=function(){closePanel();if(k>=0)change(k)};panel.appendChild(b)
 }
 for(var j=0;j<names.length;j++)add(names[j],j);
 add('收起',-1);
 if(hint){var p=document.createElement('p');p.textContent=hint;panel.appendChild(p)}
 (panel.querySelector('button.on')||panel.querySelector('button')).focus()
}
el('stats').onclick=function(){menu('stats',[])};
el('accent').onclick=function(){menu('accent',labels,state.accent,function(k){
 state.accent=k;select(i,!a.paused,true,Math.max(0,current))
},'按说话人地区区分 · 合成语音')};
function timer(min){
 goal=min;remaining=Math.max(0,min*60);rounds=min==-1?queue(i).length:0;
 el('timer').textContent=rounds?'仅听一轮':min?min+' 分钟':'练习时长';
 if(min)one=false;
 el('repeat').textContent=one?'单课循环':'列表循环'
}
function finish(){
 finished=true;timer(0);a.pause();save();note('这次练习完成啦，休息一下吧。')
}
function groupLength(){
 var q=queue(i),sum=0;
 for(var n=0;n<q.length;n++)sum+=catalog[q[n]][2][state.accent];
 return duration(Math.round(sum/([1,.88,1.12][mode])))
}
function showLength(){
 el('groupTitle').textContent=queue(i).length+' 课';
 el('length').textContent='共约 '+groupLength()
}
el('timer').onclick=function(){
 var g=group(i),mins=[2,5,10,15][g];
 menu('timer',['只听一轮',mins+' 分钟','30 分钟','取消计划'],-2,function(k){
  timer([-1,mins,30,0][k]);note(k==3?'已取消计划':k?'按实际播放计时，听完当前句再停':'从本课开始，每课听一次');
  if(k==0)select(i,true,true,0);else if(k!=3&&a.paused)start()
 },['家长陪听，2 岁以下建议关画面，面对面做动作。','试着听指令找图、模仿动作。','听完后，试着说出地图上的城市或题目的答案。','先听对话，再回答复盘问题。'][g]+' 本组 '+queue(i).length+' 课，当前语速约 '+groupLength()+'。时长可选。')
};
function speed(){try{a.playbackRate=[1,.88,1.12][mode]}catch(e){}}
el('mode').onclick=function(){menu('mode',modes,mode,function(k){
 mode=k;document.body.className=['','night','sport'][k];el('mode').textContent=modes[k]+' ▾';
 speed();showLength();if(k==1){timer(20);el('timer').textContent='20 分钟后停'}else timer(0);paint()
},'通勤正常连播 · 睡前降速暗屏，20 分钟停 · 运动加速，大播放键')};
function syncStory(){
 var bank=timings[state.accent][i],time=a.currentTime,n=0;
 if(!bank||!lessons[i])return;
 if(resumeAt&&bank[resumeAt])time=bank[resumeAt];
 while(n<bank.length-2&&time>=bank[n+1])n++;
 var row=lessons[i][1+n];
 if(current!=n){
  current=n;
  var role=speakers[i]?Number(speakers[i].charAt(n)):0;
  if(row[0].indexOf('talk:')===0)role=+row[0].split(':')[2];
  var tag=role==1?'对话 A':role==2?'对话 B':role>=3?'复盘':stages[level(i)];
  el('title').textContent=lessons[i][0]+' · '+tag+' · '+(n+1)+'/'+(bank.length-1);
  el('fill').style.width=((n+1)/(bank.length-1)*100)+'%';
  el('en').textContent=row[1];el('cn').textContent=row[2];
  el('en').className=row[1].length>38?'long':''
 }
 if(!state.off&&!document.hidden&&window.storyFrame){
  var t=Math.min(.999,Math.max(0,(time-bank[n])/(bank[n+1]-bank[n])));
  storyFrame(i,row[0],window.storyRate&&mode!=1?t:.76)
 }
}
function paint(){
 clearInterval(frameTimer);frameTimer=0;
 el('visual').textContent=state.off?'纯听 · 开':'画面 · 开';
 document.querySelector('aside').style.display=state.off?'none':'';
 document.querySelector('article').className=state.off?'listen':'';
 syncStory();
 if(!a.paused&&!document.hidden&&!state.off&&mode!=1&&window.storyRate)
  frameTimer=setInterval(syncStory,Math.round(1000/window.storyRate))
}
document.addEventListener('visibilitychange',paint);
function start(){var r=a.play();if(r&&r.catch)r.catch(function(e){if(e.name!='AbortError')el('play').textContent=e.name=='NotAllowedError'?'▶ 开始听':'▶ 重试'})}
function renderPage(num){
 var q=queue(i),pages=Math.ceil(q.length/6),root=el('courses');
 page=(num+pages)%pages;root.innerHTML='';
 for(var j=page*6;j<Math.min(q.length,(page+1)*6);j++)(function(n){
  var k=q[n],b=document.createElement('button'),d=Math.round(catalog[k][2][state.accent]);
  b.innerHTML='<b>'+(n<9?'0':'')+(n+1)+'</b><span>'+catalog[k][0]+'</span><small>'+stages[level(k)]+'<br>'+Math.floor(d/60)+':'+('0'+d%60).slice(-2)+'</small>';
  if(k==i)b.className='on';
  b.onclick=function(){note('');select(k,true,false,0);el('play').focus()};
  root.appendChild(b)
 })(j);
 el('page').textContent=(page+1)+' / '+pages
}
el('earlier').onclick=function(){renderPage(page-1);el('courses').firstChild.focus()};
el('later').onclick=function(){renderPage(page+1);el('courses').firstChild.focus()};
function select(k,run,planned,from){
 if(!planned&&goal&&(rounds||group(i)!=group(k))){timer(0);note('已切换课程，原练习计划已结束')}
 if(k!=i)remember();
 current=-1;resumeAt=from||0;
 var g=group(k);i=k;state.lesson=k;state.recent[g]=k;state.level=state.abilities[g];save();last=0;
 showPath();el('title').textContent=catalog[k][0];el('en').textContent='';el('cn').textContent='';
 el('fill').style.width='0%';
 var context=el('stage').getContext('2d');if(context)context.clearRect(0,0,360,300);
 if(window.invalidateStory)window.invalidateStory();
 fetchText(k);
 a.src=k<12?folders[state.accent]+k+'.mp3':'library/'+(folders[state.accent]||'us/')+catalog[k][1]+'.mp3';
 speed();showLength();
 el('accent').textContent=labels[state.accent]+' ▾';
 for(var j=0;j<4;j++)ages[j].className=j==g?'on':'';
 renderPage(Math.floor(position(k)/6));
 if(run)start();else el('play').textContent='▶ 开始听';
 paint()
}
function step(n,planned){
 var q=queue(i);select(q[(position(i)+q.length+n)%q.length],true,planned)
}
function difficulty(k){return catalog[k][6]}
function vote(score){
 var here=difficulty(i);
 // Anchor the estimate to the exercise just heard, including manual course changes.
 var estimate=.75*here+.25*state.level;
 state.level=Math.max(0,Math.min(3,estimate+(score==0?-.32:score==1 ? .36:.09)));
 state.abilities[group(i)]=state.level;state.votes[i]=score;save();
 if(!state.manual){
  var k=recommend(score);
  if(k==i){
   select(i,true,true);note('已是本组第一课，可以跟着再听一次。');return
  }
  select(k,true);note('已选'+stages[level(k)]+'课「'+catalog[k][0]+'」')
 }else note('已记录本课反馈')
}
function recommend(score){
 var q=queue(i),pos=position(i),target=state.level,dir=score==0?-1:1;
 var best=-Infinity,k=i;
 for(var d=1;d<=(score==.7?1:3);d++){
  var candidate=q[pos+d*dir];if(candidate==null)continue;
  var value=-Math.abs(difficulty(candidate)-target)-(state.votes[candidate]!=null ? .08:0);
  if(value>best){best=value;k=candidate}
 }
 if(k==i&&dir==1){
  for(var n=q.length-2;n>=0;n--)if(state.votes[q[n]]!==1)return q[n];
  return stageStart(group(i),2)
 }
 return k
}
el('hard').onclick=function(){vote(0)};el('fit').onclick=function(){vote(.7)};el('easy').onclick=function(){vote(1)};
function autoLabel(){el('auto').textContent='智能选课 · '+(state.manual?'关':'开')}
el('auto').onclick=function(){state.manual=!state.manual;save();autoLabel();note(state.manual?'按课程顺序播放':'点击难度反馈，自动匹配同龄组下一课')};
for(var j=0;j<4;j++)(function(k){
 ages[k].onclick=function(){var next=state.recent[k];note('');select(next,true,false,state.resume[next]||0)}
})(j);
a.ontimeupdate=function(){
 var prev=last,delta=a.currentTime-last;last=a.currentTime;
 var marks=timings[state.accent][i];
 if(delta>0&&delta<2&&!a.seeking){
  if(goal>0){
   remaining-=delta/(a.playbackRate||1);
   if(marks&&remaining<=0)for(var j=1;j<marks.length;j++)if(prev<marks[j]-.21&&last>=marks[j]-.21){finish();break}
  }
  var key=day(0);state.days[key]=(state.days[key]||0)+delta/(a.playbackRate||1);
  if(Math.floor(last/5)!=Math.floor((last-delta)/5))remember()
 }
 if(!frameTimer||a.paused||a.seeking)syncStory()
};
a.onended=function(){
 state.resume[i]=0;save();if(finished)return;
 if((rounds&&!--rounds)||(goal>0&&remaining<=0)){finish();return}
 note('');step(one?0:1,true)
};
a.onseeked=syncStory;
a.onplaying=paint;
a.onwaiting=function(){clearInterval(frameTimer);frameTimer=0};
a.onplay=function(){finished=false;if(el('notice').textContent.indexOf('这次练习完成')===0)note('');el('play').textContent='Ⅱ 暂停';speed()};
a.onpause=function(){clearInterval(frameTimer);frameTimer=0;remember();if(a.paused)el('play').textContent='▶ 继续听'};
a.onerror=function(){note('音频暂时无法播放，请重试或换个口音');el('play').textContent='▶ 重试'};
el('play').onclick=function(){if(a.paused){if(a.error)a.load();start()}else a.pause()};
el('prev').onclick=function(){step(-1)};el('next').onclick=function(){step(1)};
el('repeat').onclick=function(){if(rounds)timer(0);one=!one;this.textContent=one?'单课循环':'列表循环'};
el('visual').onclick=function(){state.off=!state.off;save();paint()};
function subtitles(){
 var k=state.subtitle||0;
 el('caption').textContent=['双语字幕','英文字幕','隐藏字幕'][k];
 el('cn').style.visibility=k==0?'visible':'hidden';
 el('en').style.visibility=k==2?'hidden':'visible';
 el('en').setAttribute('aria-hidden',k==2?'true':'false')
}
el('caption').onclick=function(){state.subtitle=((state.subtitle||0)+1)%3;save();subtitles()};
subtitles();
document.onkeydown=function(e){
 var k=e.keyCode,active=document.activeElement;
 if(k==27&&!el('quiz').hidden){el('exitQuiz').click();return}
 if(k==27&&showing){closePanel();return}
 if(active===document.body&&(k==13||k==23||k==66)){e.preventDefault();el('play').click();return}
 if(k==23||k==66){e.preventDefault();active.click();return}
 if(k<37||k>40)return;e.preventDefault();
 var all=document.querySelectorAll(el('quiz').hidden?'main button,main a':'#quiz button:not([disabled])'),r=active.getBoundingClientRect(),best=Infinity,target;
 for(var j=0;j<all.length;j++){
  var b=all[j],s=b.getBoundingClientRect();if(!s.width||b===active)continue;
  var x=s.left+s.width/2-r.left-r.width/2,y=s.top+s.height/2-r.top-r.height/2;
  var along=[-x,-y,x,y][k-37],across=Math.abs(k%2?y:x);
  if(along<5||(k%2&&across>28))continue;
  var cost=along+across*2;if(cost<best){best=cost;target=b}
 }
 if(target)target.focus()
};
window.addEventListener('pagehide',remember);
autoLabel();select(i,true,false,state.resume[i]||0);if(window.innerWidth>760)el('play').focus()
