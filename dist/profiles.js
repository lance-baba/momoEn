// Fixed, non-identifying names work with a TV remote and require no keyboard.
// Keep the storage key fixed for this page's lifetime, including pagehide.
var children=['小鹿','小鲸','小兔','小熊','小鸟','小象'],child=0;
function childKey(n){return n?'momo.child.'+n:'momo'}
function readChild(){
 try{
  var n=Number(localStorage.getItem('momo.active'));
  if(children[n])child=n;
  var record=JSON.parse(localStorage.getItem(childKey(child))||'{}');
  if(!child&&record.lesson==null)record.lesson=Number(localStorage.lesson);
  return record
 }catch(e){return {}}
}
function save(){
 try{localStorage.setItem(childKey(child),JSON.stringify(state));return true}
 catch(e){note('本机无法保存进度，请检查浏览器存储空间。');return false}
}
function switchChild(n,age){
 if(n===child)return;
 pauseLesson();remember();
 if(!save())return;
 try{
  if(!localStorage.getItem(childKey(n))){
   var first=albums[age][1][0];
   localStorage.setItem(childKey(n),JSON.stringify({lesson:first,album:age}))
  }
  localStorage.setItem('momo.active',n);
  // Reset active media, callbacks and exercise state at the page boundary.
  if(location.hash)history.replaceState(null,'',location.href.split('#')[0]);
  location.reload()
 }catch(e){note('无法切换档案，请允许浏览器在本机保存数据。')}
}
function profileMenu(){
 var slots=[0],names=['查看家长报告'],free=0;
 try{
  for(var n=1;n<children.length;n++){
   if(localStorage.getItem(childKey(n)))slots.push(n);
   else if(!free)free=n
  }
 }catch(e){}
 slots.forEach(function(n){names.push(children[n]+(n===child?' · 当前档案':''))});
 if(free)names.push('＋ 添加孩子 · '+children[free]);
 menu('profile',names,slots.indexOf(child)+1,function(j){
  if(!j){menu('profile',[],-2,null,null,true);return}
  if(j<=slots.length){switchChild(slots[j-1]);return}
  menu('profile',['0–3 岁','4–6 岁','7–12 岁','13–15 岁'],-2,function(g){switchChild(free,g)},'为'+children[free]+'选择起始年龄，之后可以随时调整。')
 },'收藏、续听、反馈和练习分开保存。清除浏览器数据会删除本机档案。')
}
function familyReport(){
 var total=0,repeats=0,counts={},top=[],words={},examples=[];
 Object.keys(state.plays).forEach(function(id){
  var k=+id,n=state.plays[k],album=albumFor(k);
  if(album==null||!n)return;
  total+=n;repeats+=n-1;
  counts[album]=(counts[album]||0)+n
 });
 top=Object.keys(counts).sort(function(a,b){return counts[b]-counts[a]}).slice(0,3);
 Object.keys(state.exposure||{}).forEach(function(id){
  if(tasks[id])words[tasks[id][1].toLowerCase()]=true
 });
 examples=Object.keys(words);
 return '<h3>'+children[child]+'的陪听记录</h3><p>故事听完 '+total+' 次 · 其中重听 '+repeats+' 次</p>'+
  (top.length?'<p>常听专辑　'+top.map(function(n){return albums[n][0]+' × '+counts[n]}).join('　')+'</p>':'')+
  '<p>听过的核心词 '+examples.length+' 个'+(examples.length?'　'+examples.slice(-6).join(' · '):'')+'</p>'+
  '<p>单次播放至少 65% 并到达结尾计一次。核心词从本版起按实际听过的重点句记录，接触不代表掌握。</p>'
}
