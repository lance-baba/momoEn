// Keep album IDs stable. Difficulty here describes listening demands across albums.
var albums=[
 ['小兔的一天',[0,1,2],'亲子律动','听懂问候，跟着做动作',0],
 ['小动物的一天',[3,32,34,4,38,48],'动物故事','能跟着短句找人、找东西',1],
 ['科学社 · 气球车',[526,527,528,532,533],'校园发明','听懂两人轮流说话，跟上几次尝试',3],
 ['校园电台之谜',[529,530,531,534,535],'声音推理','能对比线索，听懂推测和验证',4],
 ['小伙伴的惊喜',[32,36,42,46,50],'生活童话','听出谁做了什么，跟住简单情节',2],
 ['上学路上',[6,7,8],'校园日常','听懂借东西、问路等简短交流',2],
 ['周末计划有变',[9,85,88,97],'朋友出游','听懂计划变动和原因',4],
 ['旅途小插曲',[11,72,73,99],'旅行对话','能在较长对话中跟住地点和时间变化',5]
];
albums=albums.concat(shelf);
// Only reviewed stories and self-contained dialogues are eligible for family listening.
// Picture dependence is a separate filter, never a proxy for story suitability.
var familyTypes={};
albums.forEach(function(album){
 album[1].forEach(function(k){
  familyTypes[k]=(studio[k]&&studio[k][0])||k==6||k==7||k==9||(k>=526&&k<=535)||/^r2-0[1-6]$/.test(catalog[k][1])?'对话':'故事'
 })
});
function contentType(k){return familyTypes[k]||(needsPicture(k)?'看图':'听辨')}
function albumFor(k,preferred){
 if(albums[preferred]&&albums[preferred][1].indexOf(k)>=0)return preferred;
 for(var j=0;j<albums.length;j++)if(albums[j][1].indexOf(k)>=0)return j;
 return null
}
function cut(){return state.album!=null&&studio[i]}
function timeline(){return cut()?cut()[2]:timings[0][i]}
function storySeconds(k){
 var m=studio[k]&&studio[k][2];return m?m[m.length-1]:catalog[k][2][0]
}
function albumInfo(n){
 var album=albums[n],total=0;
 album[1].forEach(function(k){total+=storySeconds(k)});
 return album[2]+' · '+album[1].length+' 集 · 约 '+duration(Math.round(total))+'\n'+album[3]
}
var introductions={
 532:'图书馆收到了鼓，音乐老师却收到了书。机器人到底走错了哪一步？',
 533:'科学展快开门了，米娅和利奥做的满天星却不见了。',
 534:'节目结束后，录音里有人轻声说“再试一次”。是谁在说话？',
 535:'同一句广播，操场上有人听见一遍，有人却听见两遍。',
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
for(var storyId in storyIntros)introductions[storyId]=storyIntros[storyId];
// Keep each series in order. A story can be in two albums but only plays once.
var collections=[[],[],[],[]],collectionSeconds=[0,0,0,0];
albums.forEach(function(album){
 album[1].forEach(function(k){
  var g=catalog[k][4],list=collections[g];
  if(list.indexOf(k)<0){list.push(k);collectionSeconds[g]+=storySeconds(k)}
 })
});
function needsPicture(k){
 return (k>=12&&k<=31)||(k>=32&&k<52&&(k%2==1||k==40||k==44))||
        (k>=52&&k<72&&(k%2==0||k==63))||(k>=102&&k<202)
}
function filtered(ids){
 return ids.filter(function(k){return catalog[k]&&(!state.off||!needsPicture(k))})
}
function familiarList(){
 var q=state.favorites.slice();
 state.frequent.forEach(function(k){if(q.indexOf(k)<0)q.push(k)});
 return filtered(q).filter(function(k){return !!familyTypes[k]})
}
function listeningQueue(){
 if(state.album=='all')return collections[group(i)];
 if(state.album=='saved')return familiarList();
 if(albums[state.album])return albums[state.album][1];
 return filtered(queue(i))
}
function openList(key,k,from){
 el('study').hidden=true;el('browse').setAttribute('aria-expanded','false');
 el('preferences').hidden=true;el('settings').setAttribute('aria-expanded','false');
 note('');select(k,true,false,from||0,key);playerFocus()
}
function pickAlbum(n){
 openList(n,albums[n][1][0],0)
}
function resumeFamily(g){
 var k=state.home[g],key=state.lists[g];
 if(!familyTypes[k]||group(k)!=g){pickAlbum(g);return}
 if(key!='all'&&(key!='saved'||familiarList().indexOf(k)<0))key=albumFor(k,key);
 openList(key,k,storyPosition(k))
}
function storyPosition(k){return state.storyResume[k]||0}
// Prefer a different album for this age, balancing feedback with prior listening.
function nextAlbum(k){
 var g=group(k),now=albumFor(k,state.album),rank=-Infinity,best=g;
 var target=state.manual?null:state.storyLevel[g];
 albums.forEach(function(album,n){
  if(n===now||album[1][0]===k)return;
  var gap=Math.abs(group(album[1][0])-g);
  if(gap)return;
  var unseen=album[1].some(function(id){return !state.plays[id]});
  var score=(unseen?3:0)-gap*8-Math.min(4,state.visits[n]||0);
  if(target!=null)score-=Math.abs(album[4]-target)*5;
  if(score>rank){rank=score;best=n}
 });
 return best
}
function showFamily(){
 var saved=state.favorites.indexOf(i)>=0,album=albums[state.album],q=listeningQueue(),where=q.indexOf(i);
 el('favorite').textContent=saved?'★ 已收藏':'☆ 收藏';
 el('favorite').setAttribute('aria-pressed',saved?'true':'false');
 var total=collectionSeconds[group(i)];
 el('flow').textContent='精选 '+Math.floor(total/60)+' 分';
 el('flow').title='从头连听本年龄组 '+collections[group(i)].length+' 集 · 原速 '+duration(Math.round(total));
 el('flow').setAttribute('aria-label',el('flow').title);
 el('series').textContent=(state.album=='all'?'本龄精选':state.album=='saved'?'常听故事':album?album[0]:'课程练习')+
  (where<0?'':'  '+(where+1)+' / '+q.length);
 el('intro').textContent=introductions[i]||tasks[i][0];
 el('intro').hidden=!!state.hideIntro;
 el('hint').textContent=state.hideIntro?'简介 ▾':'收起 ▴';
 el('hint').setAttribute('aria-expanded',state.hideIntro?'false':'true');
 el('kind').textContent=state.album==null?(needsPicture(i)?'建议看图':'练习'):contentType(i);
 el('familiar').textContent='常听'+(familiarList().length?' · '+familiarList().length:'');
 el('home').hidden=state.album!=null;
 el('resumeStudy').hidden=!catalog[state.lastTraining]||state.album==null;
 if(!el('resumeStudy').hidden)el('resumeStudy').title=catalog[state.lastTraining][0];
 el('savedStudy').hidden=!state.favorites.some(function(k){return !familyTypes[k]});
 el('chapters').hidden=!album&&state.album!='all';
 el('settings').textContent=state.off?'纯听 · 设置':'播放设置'
}
function markFinished(){
 if(state.album==null||listened<storySeconds(i)*.65)return;
 state.plays[i]=(state.plays[i]||0)+1;
 if(state.plays[i]>=2&&state.album!='saved'){
  var pos=state.frequent.indexOf(i);if(pos>=0)state.frequent.splice(pos,1);
  state.frequent.unshift(i);state.frequent.length=Math.min(state.frequent.length,8)
 }
}
function initFamily(){
 state.favorites=state.favorites||[];state.frequent=state.frequent||[];state.plays=state.plays||{};
 state.lists=state.lists||{};state.storyResume=state.storyResume||{};
 state.storyLevel=state.storyLevel||{};state.visits=state.visits||{};
 if(!state.home){
  state.home={};
  for(var id in familyTypes){
   var cue=state.resume[id]||0,clip=studio[id];
   if(clip)cue=Math.max(0,cue-clip[0]);
   state.storyResume[id]=clip&&cue>=clip[2].length-1?0:cue
  }
  state.recent.forEach(function(k,g){if(familyTypes[k]&&state.lists[g]!=null)state.home[g]=k});
  if(catalog[state.lesson]&&familyTypes[i]){
   state.home[group(i)]=i;
  }else if(catalog[state.lesson])state.lastTraining=i
 }
 var g=catalog[state.lesson]?group(i):1;
 if(state.album==null&&familyTypes[state.lastFamily])g=group(state.lastFamily);
 i=familyTypes[state.home[g]]?state.home[g]:albums[g][1][0];
 state.album=state.lists[g];
 if(state.album!='all'&&(state.album!='saved'||familiarList().indexOf(i)<0))state.album=albumFor(i,state.album);
 el('home').onclick=function(){resumeFamily(state.lastFamily==null?group(i):group(state.lastFamily))};
 function practiceAt(k){note('');select(k,true,false,state.resume[k]||0);playerFocus()}
 el('resumeStudy').onclick=function(){practiceAt(state.lastTraining)};
 el('savedStudy').onclick=function(){
  var q=state.favorites.filter(function(k){return !familyTypes[k]});
  menu('savedStudy',q.map(function(k){return catalog[k][0]}),-2,function(n){practiceAt(q[n])})
 };
 el('favorite').onclick=function(){
  var q=state.favorites,p=q.indexOf(i);
  if(p<0)q.unshift(i);else q.splice(p,1);
  if(state.album=='saved'){
   if(familiarList().indexOf(i)<0)state.album=state.lists[group(i)]=albumFor(i);
   if(goal==-1)timer(-1)
  }
  if(!familyTypes[i])note(p<0?'已加入「课程与练习」里的练习收藏':'已移出练习收藏');
  save();showFamily()
 };
 el('hint').onclick=function(){state.hideIntro=!state.hideIntro;save();showFamily()};
 el('flow').onclick=function(){
  one=false;
  openList('all',collections[group(i)][0],0);
  if(!goal)timer(-1)
 };
 el('chapters').onclick=function(){
  var n=state.album,ids=listeningQueue();
  menu('chapters',ids.map(function(k,j){return (j+1)+'  '+catalog[k][0]+' · '+duration(Math.round(storySeconds(k)))}),
   ids.indexOf(i),function(j){openList(n,ids[j])},n=='all'?el('flow').title:albums[n][0]+' · '+albums[n][3])
 };
 el('albums').onclick=function(){
  var order=[],names=[];
  albums.forEach(function(album,n){if(group(album[1][0])==group(i))order.unshift(n);else order.push(n)});
  var first=order.indexOf(group(i));order.unshift(order.splice(first,1)[0]);
  order.forEach(function(n){names.push(albums[n][0]+'\n'+albumInfo(n))});
  menu('albums',names,order.indexOf(state.album),function(n){pickAlbum(order[n])},'按听得懂的内容选专辑，可跨年龄收听。时长按原速计算。')
 };
 el('familiar').onclick=function(){
  var ids=familiarList(),names=ids.length?['▶ 从头连播']:['听本组精选'];
  ids.forEach(function(k){names.push((state.favorites.indexOf(k)>=0?'★ ':'')+catalog[k][0])});
  menu('familiar',names,-2,function(n){
   if(!ids.length){pickAlbum(group(i));return}
   var k=ids[Math.max(0,n-1)];openList('saved',k,n?storyPosition(k):0)
  },'收藏和多次听完的故事会出现在这里。练习收藏在「课程与练习」中。')
 };
 el('fresh').onclick=function(){pickAlbum(nextAlbum(i))};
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
 bind('play',start);bind('pause',pauseLesson);
 bind('nexttrack',function(){step(1)});bind('previoustrack',function(){step(-1)});
 bind('seekbackward',function(){jump(-1)});bind('seekforward',function(){jump(1)});
 bind('seekto',function(d){if(!reading&&isFinite(a.duration))a.currentTime=Math.min(a.duration,Math.max(0,d.seekTime))})
}
function mediaTitle(){
 if(navigator.mediaSession&&window.MediaMetadata)try{
  navigator.mediaSession.metadata=new MediaMetadata({title:catalog[i][0],artist:'小耳朵英语',album:el('series').textContent})
 }catch(e){}
}
