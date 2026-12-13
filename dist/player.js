function el(id){return document.getElementById(id)}
var a=el('audio'),ages=document.querySelectorAll('nav button'),list=document.querySelectorAll('footer button'),panel=el('panel');
var state={},one=false,end=0,mode=0,showing='',last=0,scene=-1,loading=false;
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
 clearTimeout(end);end=0;el('timer').textContent=min?min+' 分钟后停':'定时关闭';
 if(min)end=setTimeout(function(){a.pause();timer(0);note('定时已到，播放已暂停')},min*60000)
}
el('timer').onclick=function(){menu('timer',['10 分钟','20 分钟','30 分钟','取消定时'],null,function(k){timer([10,20,30,0][k])})};
function speed(){try{a.playbackRate=[1,.88,1.12][mode]}catch(e){}}
el('mode').onclick=function(){menu('mode',modes,mode,function(k){
 mode=k;document.body.className=['','night','sport'][k];el('mode').textContent=modes[k]+' ▾';
 speed();if(k==1)timer(20);else timer(0);paint()
},'通勤正常连播 · 睡前降速暗屏，20 分钟停 · 运动加速，大播放键')};
function line(){
 var d=lessons[i],m=state.accent?timings[state.accent][i]:d[7],n=a.currentTime>=m[2]?2:a.currentTime>=m[1]?1:0;
 el('title').textContent=d[0]+'　'+(n+1)+' / 3';el('en').textContent=d[1+n*2];el('cn').textContent=d[2+n*2]
}
function start(){var r=a.play();if(r&&r.catch)r.catch(function(e){if(e.name!='AbortError')el('play').textContent=e.name=='NotAllowedError'?'▶ 开始听':'▶ 重试'})}
function select(k,run){
 var g=Math.floor(k/3);i=k;state.lesson=k;save();last=0;
 a.src=folders[state.accent]+k+'.mp3';speed();line();
 el('accent').textContent=labels[state.accent]+' ▾';
 for(var j=0;j<4;j++)ages[j].className=j==g?'on':'';
 for(j=0;j<3;j++){list[j].innerHTML='<b>0'+(j+1)+'</b>'+lessons[g*3+j][0];list[j].className=j==k%3?'on':''}
 if(run)start();else el('play').textContent='▶ 开始听';
 paint()
}
function step(n){select(i-i%3+(i%3+3+n)%3,true)}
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
  var score=-Math.abs(probability-.7)-(j==i?.26:0)-(state.votes[j]===1?.09:0);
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
 var delta=a.currentTime-last;last=a.currentTime;
 if(delta>0&&delta<2&&!a.seeking){
  var key=day(0);state.days[key]=(state.days[key]||0)+delta/(a.playbackRate||1);
  if(Math.floor(last/5)!=Math.floor((last-delta)/5))save()
 }
 line()
};
a.onended=function(){save();note('');step(one?0:1)};
a.onplay=function(){el('play').textContent='Ⅱ 暂停';speed()};
a.onpause=function(){save();el('play').textContent='▶ 继续听'};
a.onerror=function(){note('音频暂时无法播放，请重试或换个口音');el('play').textContent='▶ 重试'};
el('play').onclick=function(){if(a.paused){if(a.error)a.load();start()}else a.pause()};
el('prev').onclick=function(){step(-1)};el('next').onclick=function(){step(1)};
el('repeat').onclick=function(){one=!one;this.textContent=one?'单课循环':'列表循环'};
function paint(){
 var aside=document.querySelector('aside');
 el('visual').textContent='画面 · '+(state.off?'关':'开');
 aside.style.display=state.off?'none':'';
 if(state.off||mode==1){aside.className='';scene=-1;el('art').style.display='none';return}
 el('art').style.display='';
 if(!window.drawLesson){
  if(loading||!window.WebGLRenderingContext)return;
  if((navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)||/Android [2-7]\./.test(navigator.userAgent))return;
  loading=true;
  var test=document.createElement('canvas');
  try{var gl=test.getContext('webgl',{failIfMajorPerformanceCaveat:true});if(!gl)return;var ext=gl.getExtension('WEBGL_lose_context');if(ext)ext.loseContext()}catch(e){return}
  function load(url,cb){var tag=document.createElement('script');tag.onload=cb;tag.src=url;document.body.appendChild(tag)}
  load('three.min.js',function(){load('art.js',paint)});return
 }
 if(scene!=i)try{drawLesson(i);aside.className='ready';scene=i}catch(e){aside.className='';el('art').style.display='none'}
}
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
