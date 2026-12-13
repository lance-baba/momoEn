function el(id){return document.getElementById(id)}
var a=el('audio'),ages=document.querySelectorAll('nav button'),list=document.querySelectorAll('footer button'),panel=el('panel');
var state={},one=false,mode=0,showing='',last=0,current=-1,frameTimer=0,goal=0,remaining=0,rounds=0,finished=false;
try{state=JSON.parse(localStorage.momo||'{}');if(state.lesson==null)state.lesson=Number(localStorage.lesson)}catch(e){}
var i=lessons[state.lesson]?Number(state.lesson):0;
var labels=['美音','英音','澳音','印度英语'],folders=['','p225/','p374/','p248/'],modes=['通勤','睡前','运动'];
state.accent=state.accent||0;
state.days=state.days||{};
state.votes=state.votes||{};
state.levels=state.levels||[1,4,7,10];state.level=state.levels[Math.floor(i/3)];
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
 return '累计听了 '+duration(total)+' · 自评听懂 '+known+' / 12 课<div class="chart">'+html+'</div><p>近七天听力时长 · 数据只保存在这台设备</p>'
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
 state.accent=k;select(i,!a.paused)
},'按说话人地区区分 · 合成语音')};
function timer(min){
 goal=min;remaining=Math.max(0,min*60);rounds=min==-1?3:0;
 el('timer').textContent=rounds?'仅听一轮':min?min+' 分钟复听':'练习时长';
 if(min)one=false;
 el('repeat').textContent=one?'单课循环':'列表循环'
}
function finish(){
 finished=true;timer(0);a.pause();save();note('这次练习完成啦，休息一下吧。')
}
function groupLength(){
 var j=i-i%3,bank=timings[state.accent],sum=0;
 for(var n=j;n<j+3;n++)sum+=bank[n][bank[n].length-1];
 return duration(Math.round(sum/([1,.88,1.12][mode])))
}
function showLength(){el('length').textContent='一轮约 '+groupLength()}
el('timer').onclick=function(){
 var g=Math.floor(i/3),mins=[2,5,10,15][g];
 menu('timer',['只听一轮',mins+' 分钟复听','取消计划'],-2,function(k){
  timer([-1,mins,0][k]);note(k==2?'已取消计划':k?'本组循环复听，听完当前句再停':'从第一课开始，每课听一次');
  if(k!=2)select(i-i%3,true,true)
 },['建议家长陪听，2 岁以下请关画面，跟孩子面对面做动作。','可以和孩子一起指认物品、模仿对话。','试着先听懂故事，再用自己的话复述。','先听大意，再听细节，最后尝试跟读。'][g]+' 本组 3 课共 36 句，一轮约 '+groupLength()+'。时长可选，无需打卡达标。')
};
function speed(){try{a.playbackRate=[1,.88,1.12][mode]}catch(e){}}
el('mode').onclick=function(){menu('mode',modes,mode,function(k){
 mode=k;document.body.className=['','night','sport'][k];el('mode').textContent=modes[k]+' ▾';
 speed();showLength();if(k==1){timer(20);el('timer').textContent='20 分钟后停'}else timer(0);paint()
},'通勤正常连播 · 睡前降速暗屏，20 分钟停 · 运动加速，大播放键')};
function syncStory(){
 var bank=timings[state.accent][i],time=a.currentTime,n=0;
 while(n<bank.length-2&&time>=bank[n+1])n++;
 var row=lessons[i][1+n];
 if(current!=n){
  current=n;
  el('title').textContent=lessons[i][0]+'　'+(n+1)+' / '+(bank.length-1);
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
function select(k,run,planned){
 if(!planned&&goal&&(rounds||Math.floor(i/3)!=Math.floor(k/3))){timer(0);note('已切换课程，原练习计划已结束')}
 current=-1;
 var g=Math.floor(k/3);i=k;state.lesson=k;save();last=0;
 a.src=folders[state.accent]+k+'.mp3';speed();showLength();syncStory();
 el('accent').textContent=labels[state.accent]+' ▾';
 for(var j=0;j<4;j++)ages[j].className=j==g?'on':'';
 for(j=0;j<3;j++){list[j].innerHTML='<b>0'+(j+1)+'</b>'+lessons[g*3+j][0];list[j].className=j==k%3?'on':''}
 if(run)start();else el('play').textContent='▶ 开始听';
 paint()
}
function step(n,planned){select(i-i%3+(i%3+3+n)%3,true,planned)}
// Online logistic ability estimate. Keep recommendations within the selected age group.
function vote(score){
 var p=1/(1+Math.exp(i-state.level));
 state.level=Math.min(i-i%3+3,Math.max(i-i%3-1,state.level+2*(score-p)));
 state.levels[Math.floor(i/3)]=state.level;state.votes[i]=score;save();
 if(!state.manual){
  var k=recommend();note('根据你的反馈，推荐「'+lessons[k][0]+'」');select(k,true)
 }else note('已记录本课反馈')
}
function recommend(){
 var base=i-i%3,best=-Infinity,k=base;
 for(var j=base;j<base+3;j++){
  var probability=1/(1+Math.exp(j-state.level));
  var score=-Math.abs(probability-.7)-(j==i ? .26 : 0)-(state.votes[j]===1?.09:0);
  if(score>best){best=score;k=j}
 }
 return k
}
el('hard').onclick=function(){vote(0)};el('fit').onclick=function(){vote(.7)};el('easy').onclick=function(){vote(1)};
function autoLabel(){el('auto').textContent='智能选课 · '+(state.manual?'关':'开')}
el('auto').onclick=function(){state.manual=!state.manual;save();autoLabel();note(state.manual?'按课程顺序播放':'点击难度反馈，自动匹配同龄组下一课')};
for(var j=0;j<4;j++)(function(k){
 ages[k].onclick=function(){state.level=state.levels[k];note('');select(k*3,true)};
 if(k<3)list[k].onclick=function(){note('');select(i-i%3+k,true)}
})(j);
a.ontimeupdate=function(){
 var prev=last,delta=a.currentTime-last;last=a.currentTime;
 var marks=timings[state.accent][i];
 if(delta>0&&delta<2&&!a.seeking){
  if(goal>0){
   remaining-=delta/(a.playbackRate||1);
   if(remaining<=0)for(var j=1;j<marks.length;j++)if(prev<marks[j]-.21&&last>=marks[j]-.21){finish();break}
  }
  var key=day(0);state.days[key]=(state.days[key]||0)+delta/(a.playbackRate||1);
  if(Math.floor(last/5)!=Math.floor((last-delta)/5))save()
 }
 if(!frameTimer||a.paused||a.seeking)syncStory()
};
a.onended=function(){
 save();if(finished)return;
 if((rounds&&!--rounds)||(goal>0&&remaining<=0)){finish();return}
 note('');step(one?0:1,true)
};
a.onseeked=syncStory;
a.onplaying=paint;
a.onwaiting=function(){clearInterval(frameTimer);frameTimer=0};
a.onplay=function(){finished=false;if(el('notice').textContent.indexOf('这次练习完成')===0)note('');el('play').textContent='Ⅱ 暂停';speed()};
a.onpause=function(){clearInterval(frameTimer);frameTimer=0;save();el('play').textContent='▶ 继续听'};
a.onerror=function(){note('音频暂时无法播放，请重试或换个口音');el('play').textContent='▶ 重试'};
el('play').onclick=function(){if(a.paused){if(a.error)a.load();start()}else a.pause()};
el('prev').onclick=function(){step(-1)};el('next').onclick=function(){step(1)};
el('repeat').onclick=function(){if(rounds)timer(0);one=!one;this.textContent=one?'单课循环':'列表循环'};
el('visual').onclick=function(){state.off=!state.off;save();paint()};
document.onkeydown=function(e){
 var k=e.keyCode,active=document.activeElement;
 if(k==27&&showing){closePanel();return}
 if(active===document.body&&(k==13||k==23||k==66)){e.preventDefault();el('play').click();return}
 if(k==23||k==66){active.click();return}
 if(k<37||k>40)return;e.preventDefault();
 var all=document.querySelectorAll('button'),r=active.getBoundingClientRect(),best=Infinity,target;
 for(var j=0;j<all.length;j++){
  var b=all[j],s=b.getBoundingClientRect();if(!s.width||b===active)continue;
  var x=s.left+s.width/2-r.left-r.width/2,y=s.top+s.height/2-r.top-r.height/2;
  var along=[-x,-y,x,y][k-37],across=Math.abs(k%2?y:x);
  if(along<5||(k%2&&across>28))continue;
  var cost=along+across*2;if(cost<best){best=cost;target=b}
 }
 if(target)target.focus()
};
window.addEventListener('pagehide',save);
autoLabel();select(i,true);if(window.innerWidth>760)el('play').focus()
