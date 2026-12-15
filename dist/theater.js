// A single optional WebGL layer. Audio and Canvas never wait for a download.
(function(){
 // Separate shot lists from the shared stage and prop constructors.
 var packs={bunny:[0,1,2],kitten:[3],park:[4,5],race:[526,527,528],radio:[529,530,531],
  school:[6,7,8],trip:[11,72,73,99],pets:[32,34,38,48],bear:[550,551,552,553,554,555],
  science:[532,533],sound:[534,535],
  out:range(536,549),farm:range(556,567),post:range(568,579),beach:range(580,590),
  map:range(591,596).concat(range(605,608)),kite:range(597,604)};
 function range(start,end){
  var ids=[];for(var i=start;i<=end;i++)ids.push(i);
  return ids
 }
 var layers={};
 Object.keys(packs).forEach(function(name){
  packs[name].forEach(function(id){layers[id]=name})
 });
 function sceneName(id){return layers[id]||''}
 var canvas,engine,failed=false,requested={},draws={},latest=null;
 var weak=/Android [2-7](?:\.|\b)/.test(navigator.userAgent)||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;
 function load(name,done){
  if(requested[name])return;
  requested[name]=true;
  var script=document.createElement('script');
  script.async=false;
  script.src='theater/'+name+'.js';
  script.onload=function(){done();refresh()};
  script.onerror=function(){
   // A failed episode download must not disable the other albums.
   if(packs[name])draws[name]=false;else failed=true;
   if(!packs[name]||latest&&sceneName(latest[0])===name)hide()
  };
  document.head.appendChild(script)
 }
 function hide(){
  latest=null;
  if(canvas)canvas.hidden=true
 }
 function refresh(){
  if(latest&&!document.hidden&&typeof syncStory=='function')syncStory()
 }
 function frame(id,n,t){
  var name=sceneName(id),quality=state.graphics||0;
  if(!name||draws[name]===false||failed||quality===1||quality===0&&weak||!window.WebGLRenderingContext){hide();return false}
  // Some courses have an introduction and a review around the family dialogue.
  if(state.album==null&&studio[id]&&studio[id][0]){
   n-=studio[id][0];
   if(n<0||n>=studio[id][2].length-1){hide();return false}
  }
  latest=[id,n,t];
  if(!window.THREE)load('three.min',function(){});
  else if(!window.momoTheater)load('stage',function(){});
  else if(!window.momoProps)load('props',function(){});
  else if(!draws[name])load(name,function(){draws[name]=window.momoScene});
  else try{
   if(!canvas){
    canvas=document.createElement('canvas');canvas.id='theater';canvas.hidden=true;
    document.querySelector('aside').appendChild(canvas);
    canvas.addEventListener('webglcontextlost',function(){
     failed=true;hide();syncStory()
    })
   }
   if(!engine)engine=window.momoTheater(canvas);
   engine.draw(draws[name],id,n,t);
   canvas.hidden=false;return true
  }catch(e){
   failed=true;hide();
   if(window.console)console.warn('3D scene unavailable',e)
  }
  if(canvas)canvas.hidden=true;
  return false
 }
 window.theater={frame:frame,hide:hide,has:sceneName,init:function(){
  var b=el('graphics'),labels=['自动','轻量','立体'];
  function label(){b.textContent='场景 · '+labels[state.graphics||0]+' ▾'}
  label();
  b.onclick=function(){
   menu('graphics',labels,state.graphics||0,function(q){
    state.graphics=q;label();save();hide();window.invalidateStory();paint();
    if(q===2&&(!window.WebGLRenderingContext||failed))note('此设备暂不支持立体场景，使用轻量画面。')
   },'自动模式为老电视使用轻量画面。支持立体的故事可在「听专辑」中找到。纯听时不绘制场景。')
  }
 }}
})();
