// Stable catalog IDs keep albums and bookmarks independent of course ordering.
var albums=[
 ['小兔的一天',[0,1,2]],
 ['小动物的一天',[3,32,34,4,38,48]],
 ['科学社 · 气球车',[526,527,528]],
 ['校园电台之谜',[529,530,531]],
 ['小伙伴的惊喜',[32,36,42,46,50]],
 ['上学路上',[6,7,8]],
 ['周末计划有变',[9,85,88,97]],
 ['旅途小插曲',[11,72,73,99]]
];
var introductions={
 0:'太阳升起来了，跟小兔一起伸伸懒腰、跳下床。',1:'听着口令拍拍手、点点脚，最后抱一抱。',2:'云朵飘过月亮，小兔准备睡觉了。',
 3:'小猫藏起来了，跟着小主人在卧室里找一找。',4:'朋友们分头准备水果和果汁，一起去野餐。',5:'套上雨靴，跟着朋友去踩水坑。',
 6:'同学借来一支铅笔，想把画画完。',7:'从操场到图书馆，听听同学怎么指路。',8:'一只小狗跟着孩子回家了，项圈上藏着线索。',
 9:'徒步那天要下大雨，朋友们得商量一个新时间。',11:'乘客看书太入迷，坐过了站。',
 32:'小狗带着一个大箱子来找小猫，猜猜里面有什么。',34:'小猪数到五，出发去找藏起来的绵羊。',36:'小青蛙有一支能让画中物品跳出来的神奇画笔。',
 38:'风把野餐布吹跑了，小兔和绵羊追着它跑。',42:'小狗过生日了，跟着丝带去找奶牛藏的礼物。',46:'小鸭和小猪想过小溪，又不想弄湿身子。',48:'小鸡快睡着了，房间里传来好多小声音。',50:'小狗开了水果店，小猪是第一位顾客。',
 72:'车站临时换了站台，有位乘客没听清广播。',73:'大家都拿到了行李，唯独绿色的小箱子不见了。',85:'风太大了，露天电影还能放吗？',88:'雨后球场上还有积水，两位朋友得重新安排网球时间。',97:'去露营要背着装备走很远，四个人该选哪种帐篷？',99:'海上起了大雾，去岛上的船还能准时出发吗？',
 526:'米娅和利奥想参加学校的赛车比赛，没马达的车怎么跑？',527:'小车一出发就往左拐，两人在找原因。',528:'比赛开始了，小车却在终点线前慢了下来。',
 529:'校园电台录到一声奇怪的哨音，每天正午都会响。',530:'米娅和利奥把院子和图书馆里的录音放在一起听。',531:'两人用风扇和空瓶子做实验，解开哨声之谜。'
};
function needsPicture(k){
 return (k>=12&&k<=31)||(k>=32&&k<52&&(k%2==1||k==40||k==44))||
        (k>=52&&k<72&&(k%2==0||k==63))||(k>=102&&k<202)
}
function filtered(ids){
 return ids.filter(function(k){return catalog[k]&&(!state.off||!needsPicture(k))})
}
function familiarList(){
 var q=state.favorites.slice();
 for(var n=0;n<state.frequent.length;n++){
  var k=state.frequent[n];if(q.indexOf(k)<0)q.push(k)
 }
 return filtered(q)
}
function listeningQueue(){
 var q=state.album=='saved'?familiarList():albums[state.album]?albums[state.album][1]:filtered(queue(i));
 return q.length?q:filtered(queue(i))
}
function openList(key,k,from){
 select(k,true,false,from||0,key);playerFocus()
}
function pickAlbum(n){
 var ids=albums[n][1],k=state.recent[group(ids[0])];
 if(ids.indexOf(k)<0)k=ids[0];
 openList(n,k,state.resume[k])
}
function showFamily(){
 var saved=state.favorites.indexOf(i)>=0,album=albums[state.album],q=listeningQueue(),where=q.indexOf(i);
 el('favorite').textContent=saved?'★ 已收藏':'☆ 收藏';
 el('favorite').setAttribute('aria-pressed',saved?'true':'false');
 el('series').textContent=(state.album=='saved'?'常听故事':album?album[0]:'分龄连播')+
  (where<0?'':'  '+(where+1)+' / '+q.length);
 el('intro').textContent=introductions[i]||tasks[i][0];
 el('intro').hidden=!!state.hideIntro;
 el('hint').textContent=state.hideIntro?'简介 ▾':'收起 ▴';
 el('hint').setAttribute('aria-expanded',state.hideIntro?'false':'true');
 el('kind').textContent=needsPicture(i)?'建议看图':'可纯听';
 el('familiar').textContent='常听'+(familiarList().length?' · '+familiarList().length:'')
}
function markFinished(){
 if(listened<catalog[i][2][0]*.65)return;
 state.plays[i]=(state.plays[i]||0)+1;
 if(state.plays[i]>=2&&state.album!='saved'){
  var pos=state.frequent.indexOf(i);if(pos>=0)state.frequent.splice(pos,1);
  state.frequent.unshift(i);state.frequent.length=Math.min(state.frequent.length,8)
 }
}
function initFamily(){
 state.favorites=state.favorites||[];state.frequent=state.frequent||[];state.plays=state.plays||{};
 state.lists=state.lists||{};
 if(!catalog[state.lesson]){i=3;state.album=1}
 if(state.album=='saved'&&familiarList().indexOf(i)<0)state.album=null;
 el('favorite').onclick=function(){
  var q=state.favorites,p=q.indexOf(i);
  if(p<0)q.unshift(i);else q.splice(p,1);
  if(state.album=='saved'){
   if(familiarList().indexOf(i)<0)state.album=state.lists[group(i)]=null;
   if(goal==-1)timer(-1)
  }
  save();showFamily()
 };
 el('hint').onclick=function(){state.hideIntro=!state.hideIntro;save();showFamily()};
 el('albums').onclick=function(){
  var order=[],names=[];
  for(var j=0;j<albums.length;j++){
   if(group(albums[j][1][0])==group(i))order.unshift(j);else order.push(j)
  }
  var first=order.indexOf(group(i));
  order.unshift(order.splice(first,1)[0]);
  order.forEach(function(n){names.push(albums[n][0]+' · '+albums[n][1].length+' 集')});
  menu('albums',names,order.indexOf(state.album),function(n){pickAlbum(order[n])},'精选纯听专辑 · 可以跨年龄选，按故事顺序循环。')
 };
 el('familiar').onclick=function(){
  var ids=familiarList(),names=ids.length?['▶ 从头连播']:['听本组精选'];
  ids.forEach(function(k){names.push((state.favorites.indexOf(k)>=0?'★ ':'')+catalog[k][0])});
  menu('familiar',names,-2,function(n){
   if(!ids.length){pickAlbum(group(i));return}
   var k=ids[Math.max(0,n-1)];openList('saved',k,n?state.resume[k]:0)
  },'收藏和多次听完的故事会出现在这里。'+(state.off?'纯听时隐藏看图练习。':'')+'记录只保留在本机。')
 };
 el('fresh').onclick=function(){
  var all=queue(i),start=position(i),best=-1,k=i,playing=listeningQueue();
  for(var j=1;j<all.length;j++){
   var x=all[(start+j)%all.length];if(state.off&&needsPicture(x))continue;
   var score=(state.plays[x]?0:8)+(needsPicture(x)?0:4)+(level(x)==level(i)?2:0)+(playing.indexOf(x)<0?1:0);
   if(score>best){best=score;k=x}
  }
  openList(null,k);note('已切换到分龄连播 · '+stages[level(k)])
 };
 installMedia()
}
// The OS controls the audio session. Never auto-resume a phone interruption.
function installMedia(){
 if(!navigator.mediaSession)return;
 function bind(name,fn){
  try{navigator.mediaSession.setActionHandler(name,function(d){
   if(el('quiz').hidden&&showing!='practice')fn(d)
  })}catch(e){}
 }
 bind('play',start);bind('pause',function(){a.pause()});
 bind('nexttrack',function(){step(1)});bind('previoustrack',function(){step(-1)});
 bind('seekbackward',function(){jump(-1)});bind('seekforward',function(){jump(1)});
 bind('seekto',function(d){if(isFinite(a.duration))a.currentTime=Math.min(a.duration,Math.max(0,d.seekTime))})
}
function mediaTitle(){
 if(navigator.mediaSession&&window.MediaMetadata)try{
  navigator.mediaSession.metadata=new MediaMetadata({title:catalog[i][0],artist:'小耳朵英语',album:el('series').textContent})
 }catch(e){}
}
