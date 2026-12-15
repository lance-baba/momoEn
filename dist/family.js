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
// Append without renumbering saved albums. The first bunny album already has all three films.
var films=[0,albums.length,albums.length+1,albums.length+2];
albums.push(
 ['小动物 · 从卧室到雨天',[3,4,5],'场景动画','听懂藏在哪里、分享食物和一起避雨',1],
 ['科学社 · 小车上赛道',[526,527,528],'场景动画','从气流和车轮看懂小车转弯的原因',3],
 ['校园电台 · 瓶口的哨声',[529,530,531],'场景动画','比较室内外录音，跟着做对照实验',4]
);
var nextVolume={},previousVolume={};
// Stable album IDs for the additional fully animated collections.
var animationAlbums=[10,1,5,7,2,3,8,9,11,12,13,14,15,16,17,18,19];
function animationPriority(n){
 return animationAlbums.indexOf(n)>=0?0:films.indexOf(n)>=0?1:2
}
function volumeAlbum(first){
 for(var n=0;n<albums.length;n++)if(albums[n][1][0]===first)return n;
 return -1
}
storyChains.forEach(function(chain){
 for(var j=1;j<chain.length;j++){
  var earlier=volumeAlbum(chain[j-1]),later=volumeAlbum(chain[j]);
  nextVolume[earlier]=later;
  previousVolume[later]=earlier
 }
});
function volumeReady(n){
 var prior=albums[previousVolume[n]];
 var ids=albums[n][1],g=group(ids[0]);
 return !prior||!!state.visits[n]||!!state.plays[prior[1][prior[1].length-1]]||
  !!(state.home&&ids.indexOf(state.home[g])>=0)
}
function continueVolume(n,k){
 var current=albums[n],next=albums[nextVolume[n]];
 if(!current||!next||k!==current[1][current[1].length-1])return null;
 return localReady()?nextVolume[n]:null
}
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
 38:'风把野餐布吹跑了，小兔和绵羊追着它跑。',42:'小狗过生日了，跟着丝带去找奶牛藏的礼物。',46:'风把杯盖吹到了小溪对岸。小鸭穿着新鞋，怎么捡回来呢？',48:'小鸡快睡着了，房间里传来好多小声音。',50:'小狗开了水果店，小猪是第一位顾客。',
 72:'车站临时换了站台，有位乘客没听清广播。',73:'大家都拿到了行李，唯独绿色的小箱子不见了。',85:'风太大了，露天电影还能放吗？',88:'雨后球场上还有积水，两位朋友得重新安排网球时间。',97:'去露营要背着装备走很远，四个人该选哪种帐篷？',99:'海上起了大雾，去岛上的船还能准时出发吗？',
 526:'米娅和利奥想参加学校的赛车比赛，没马达的车怎么跑？',527:'小车一出发就撞上利奥的椅子。是轮子卡住了吗？',528:'比赛开始了，小车却在终点线前慢了下来。',
 529:'校园电台录到一声奇怪的哨音，每天正午都会响。',530:'米娅和利奥把院子和图书馆里的录音放在一起听。',531:'风扇一直开着，怎样让哨音消失，再让它回来？'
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
function partTitle(k,n){
 var parts=sections[k],p=0;
 while(p+1<parts.length&&parts[p+1][0]<=n)p++;
 return (p+1)+'/'+parts.length+' '+parts[p][1]
}
// Don't strand a TV with no local voice when an audio episode ends.
function playableStories(q){
 if(typeof speech=='undefined'||edition=='text'||speech.scan().length)return q;
 return q.filter(function(k){return !textOnly[k]||k===i})
}
// Today's plan is a snapshot. Finishing a story must not reshuffle the rest.
var bands=['自动','Pre-A1','A1','A2','B1','B2'],bandRanks=[null,0,2,3,4,5];
function familyTarget(g){
 return bandRanks[state.band]!=null?bandRanks[state.band]:state.manual?null:state.storyLevel[g]
}
function calm(album){
 return /晚安|小熊船长|魔法厨房|水下的信|海洋研究所|岛屿相册|青春友谊|夜班来信/.test(album[0])
}
function localReady(){return typeof speech=='undefined'||edition=='text'||speech.scan().length>0}
function playableCourses(q){return localReady()?q:q.filter(recordedClip)}
function dailyList(g){
 var plan=state.plans[g];
 return plan&&plan.ids||[]
}
// A ten-slot cycle controls proportions by episode, never by cutting a story.
var mixes=['均衡','多重听','多探索'],cycles=['0120010120','0102000100','0212021201'];
function dailyKey(g){
 return [studyDay(),state.band,state.mix||0,mode==1,localReady(),familyTarget(g),catalog.length].join('/')
}
function buildDaily(g){
 var local=localReady(),target=familyTarget(g),choices=[],day=studyDay(),ids=[],seconds=0;
 var cycle=cycles[state.mix]||cycles[0],limit=[360,600,900,1200][g];
 var bins=[[],[],[]],eligible={},selected={},familiarAlbums={},firstUnheard={};
 albums.forEach(function(a,n){
  if(group(a[1][0])!=g||(!local&&textOnly[a[1][0]])||!volumeReady(n))return;
  var distance=Math.abs(a[4]-(target==null?[0,2,3,3][g]:target));
  var score=(mode==1&&!calm(a)?100:0)+4*distance+(sections[a[1][0]]?0:2);
  choices.push({n:n,score:score,tie:(n*13+day*11)%albums.length});
  familiarAlbums[n]=a[1].some(function(k){return state.plays[k]||state.favorites.indexOf(k)>=0})
 });
 choices.sort(function(a,b){return a.score-b.score||a.tie-b.tie});
 choices.forEach(function(c){
  if((mode==1||target!=null)&&c.score>=choices[0].score+4)return;
  var n=c.n;
  albums[n][1].forEach(function(k){
   if((!local&&textOnly[k])||eligible[k]!=null)return;
   eligible[k]=n;
   if(state.plays[k])bins[0].push(k);
   else{
    if(firstUnheard[n]==null)firstUnheard[n]=k;
    bins[familiarAlbums[n]||previousVolume[n]!=null?1:2].push(k)
   }
  })
 });
 function add(k){
  var n=eligible[k];
  if(n==null||selected[k])return false;
  // Keep new chapters in order even if a later chapter has a due word.
  if(!state.plays[k]&&firstUnheard[n]!==k)return false;
  selected[k]=true;ids.push(k);seconds+=storySeconds(k);
  if(firstUnheard[n]===k)albums[n][1].some(function(id){
   if(eligible[id]===n&&!state.plays[id]&&!selected[id]){firstUnheard[n]=id;return true}
  });
  return true
 }
 var due=dueWords(g).map(function(card){return card.k});
 bins[0].sort(function(a,b){
  function rank(k){
   return (state.favorites.indexOf(k)<0?100:0)+(due.indexOf(k)<0?20:0)+Math.min(10,state.plays[k])+(k*7+day*3)%11
  }
  return rank(a)-rank(b)
 });
 // Empty categories borrow from a nearby category. A cold start follows one album.
 var fresh=false;
 while(seconds<limit||ids.length<2||!fresh){
  var type=+cycle.charAt(ids.length%cycle.length);
  var order=type===0?[0,1,2]:type===1?[1,2,0]:[2,1,0];
  if(seconds>=limit&&!fresh)order=[1,2];
  var found=ids.length===1&&due.some(add);
  if(!found)found=order.some(function(b){return bins[b].some(add)});
  if(!found)break;
  if(!state.plays[ids[ids.length-1]])fresh=true
 }
 return ids
}
function startToday(){
 var g=group(i),key=dailyKey(g),plan=state.plans[g],resume=plan&&plan.key==key;
 if(!resume){
  plan=state.plans[g]={key:key,ids:buildDaily(g)}
 }
 var ids=plan.ids,k=resume&&state.lists[g]=='today'?state.home[g]:null;
 if(ids.indexOf(k)<0||finished)k=ids[0];
 one=false;openList('today',k,storyPosition(k));

}
function listeningQueue(){
 if(state.album=='today')return playableStories(dailyList(group(i)));
 if(state.album=='all')return playableStories(collections[group(i)]);
 if(state.album=='saved')return playableStories(familiarList());
 if(albums[state.album])return playableStories(albums[state.album][1]);
 return playableCourses(filtered(queue(i)))
}
function openList(key,k,from){
 if(!localReady()&&textOnly[k]){note(missingVoice);return}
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
 if(!(key=='today'&&dailyList(g).indexOf(k)>=0)&&key!='all'&&(key!='saved'||familiarList().indexOf(k)<0))key=albumFor(k,key);
 openList(key,k,storyPosition(k))
}
function storyPosition(k){return state.storyResume[k]||0}
// Prefer a different album for this age, balancing feedback with prior listening.
function nextAlbum(k){
 var g=group(k),now=albumFor(k,state.album),rank=-Infinity,best=g;
 var target=familyTarget(g),local=localReady();
 albums.forEach(function(album,n){
  if(n===now||album[1][0]===k||!volumeReady(n))return;
  var gap=Math.abs(group(album[1][0])-g);
  if(gap||(!local&&textOnly[album[1][0]]))return;
  var unseen=album[1].some(function(id){return !state.plays[id]});
  var score=(unseen?3:0)-gap*8-Math.min(4,state.visits[n]||0);
  if(textOnly[album[1][0]])score+=2;
  if(unseen&&/^v(17|21)-/.test(catalog[album[1][0]][1]))score+=.5;
  if(typeof mode!='undefined'&&mode==1&&calm(album))score+=10;
  if(target!=null)score-=Math.abs(album[4]-target)*5;
  if(score>rank){rank=score;best=n}
 });
 return best
}
function showFamily(){
 var saved=state.favorites.indexOf(i)>=0,album=albums[state.album],q=listeningQueue(),where=q.indexOf(i);
 el('favorite').textContent=saved?'★ 已收藏':'☆ 收藏';
 el('favorite').setAttribute('aria-pressed',saved?'true':'false');
 var local=localReady(),available=local?collections[group(i)]:collections[group(i)].filter(function(k){return !textOnly[k]}),total=0;
 available.forEach(function(k){total+=storySeconds(k)});
 var minutes=Math.floor(total/60);
 el('flow').textContent='精选 '+(minutes<60?minutes+'分':Math.floor(minutes/60)+'小时');
 el('flow').title='从头连听本年龄组 '+available.length+' 集 · 约 '+duration(Math.round(total))+
  (local?'（含朗读估算）':'（可直接播放的录音）');
 el('flow').setAttribute('aria-label',el('flow').title);
 el('today').title='优先听熟悉的故事、到期词所在的故事和新集';
 el('series').textContent=(state.album=='today'?'今日陪听':state.album=='all'?'本龄精选':state.album=='saved'?'常听故事':album?album[0]:'课程练习')+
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
 el('chapters').hidden=!sections[i]&&!album&&state.album!='all'&&state.album!='today';
 el('chapters').textContent=sections[i]?'章节 ▾':'选集 ▾';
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
 state.plans=state.plans||{};state.band=state.band||0;
 el('today').onclick=startToday;
 state.mix=state.mix||0;
 function mixLabel(){el('mix').textContent='陪听 · '+mixes[state.mix]+' ▾'}
 mixLabel();
 el('mix').onclick=function(){
  menu('mix',['均衡 · 5 / 3 / 2','多重听 · 7 / 2 / 1','多探索 · 3 / 3 / 4'],state.mix,function(j){
   state.mix=j;save();mixLabel();note('下次点“今日陪听”时生效。')
  },'依次是熟悉的故事、熟悉系列的新集和新系列。按集搭配，短列表、到期复习和可选内容会影响比例。')
 };
 function bandLabel(){el('difficulty').textContent='难度 · '+bands[state.band]+' ▾'}
 bandLabel();
 el('difficulty').onclick=function(){
  menu('difficulty',bands,state.band,function(j){state.band=j;save();bandLabel()},
   '今日陪听和听点新的会优先在本年龄组选最接近的难度。等级仅作选材参考，不影响正在播放的故事。')
 };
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
 if(!(state.album=='today'&&dailyList(g).indexOf(i)>=0)&&state.album!='all'&&(state.album!='saved'||familiarList().indexOf(i)<0))state.album=albumFor(i,state.album);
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
 el('longPlay').onclick=function(){
  var order=[],names=[];
  albums.forEach(function(album,n){
   if(!sections[album[1][0]])return;
   order.push(n)
  });
  order.sort(function(a,b){return (group(albums[a][1][0])!=group(i))-(group(albums[b][1][0])!=group(i))||a-b});
  order.forEach(function(n){
   var album=albums[n],ids=album[1],age=['0–3','4–6','7–12','13–15'][group(ids[0])];
   names.push(album[0]+' · '+age+' 岁\n'+albumInfo(n)+'\n'+introductions[ids[0]].split('。')[0])
  });
  menu('longPlay',names,order.indexOf(albumFor(i)),function(j){
   var n=order[j],ids=albums[n][1],k=state.home[group(ids[0])];
   if(ids.indexOf(k)<0||playableStories(ids).indexOf(k)<0)k=ids[0];
   openList(n,k,storyPosition(k))
  },'新系列与番外需安装本地美音，时长为估算。等级仅作选材参考。')
 };
 el('chapters').onclick=function(){
  if(sections[i]){
   var album=albumFor(i,state.album),ids=albums[album][1],items=[],targets=[],active=0;
   var byEpisode=/^v(1[67]|21)-/.test(catalog[i][1])||state.album=='today'||state.album=='saved';
   var list=byEpisode?[i]:ids;
   if(byEpisode&&state.album===album&&ids.length>1){
    ids.forEach(function(k,j){
     if(k===i)return;
     items.push('第 '+(j+1)+' 集 · '+catalog[k][0]+'\n'+duration(Math.round(storySeconds(k))));
     targets.push([k,0])
    });
   }
   list.forEach(function(k,j){
    sections[k].forEach(function(part,p){
     if(k===i&&current>=part[0])active=items.length;
     var source=textOnly[k]||edition=='text'?'系统朗读':'高清录音';
     items.push((j+1)+'.'+(p+1)+'  '+part[1]+'\n'+catalog[k][0]+' · '+source);
     targets.push([k,part[0]])
    })
   });
   menu('chapters',items,active,function(idx){
    var target=targets[idx];
    openList(state.album==null?album:state.album,target[0],target[1])
   },'选择章节可直接从该段开始听。新系列与番外需要本地美音。');
   return
  }
  var n=state.album,ids=listeningQueue();
  menu('chapters',ids.map(function(k,j){return (j+1)+'  '+catalog[k][0]+' · '+duration(Math.round(storySeconds(k)))}),
   ids.indexOf(i),function(j){openList(n,ids[j])},n=='today'?'今日陪听':n=='all'?el('flow').title:albums[n][0]+' · '+albums[n][3])
 };
 var ageLabels=['0–3 岁','4–6 岁','7–12 岁','13–15 岁'];
 function showAlbums(g){
  var order=[],names=['切换年龄段\n正在浏览 '+ageLabels[g]],target=familyTarget(g),local=localReady();
  albums.forEach(function(album,n){if(group(album[1][0])===g)order.push(n)});
  function distance(n){
   var a=albums[n],first=a[1][0],rank=target==null?[0,2,3,3][g]:target;
   return Math.abs(a[4]-rank)+(!local&&textOnly[first]?10:0)+(volumeReady(n)?0:7)
  }
  order.sort(function(a,b){return animationPriority(a)-animationPriority(b)||distance(a)-distance(b)||b-a});
  order.forEach(function(n){names.push((animationPriority(n)<2?'动画 · ':'')+albums[n][0]+'\n'+albumInfo(n))});
  var active=order.indexOf(state.album);
  menu('albums',names,active<0?-2:active+1,function(n){
   if(n){pickAlbum(order[n-1]);return}
   menu('albums',ageLabels,g,function(k){showAlbums(k)},'选年龄只是浏览专辑。开始播放后才会切换年龄组。')
  },'按听懂的程度选。续篇可以直接打开，连播时会接到下一卷。')
 }
 el('albums').onclick=function(){showAlbums(group(i))};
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
