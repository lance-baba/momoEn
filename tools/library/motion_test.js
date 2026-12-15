// Run from the repository root with node tools/library/motion_test.js.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync('dist/story.js','utf8');
function stage(old,reduced){
 const log=[],requests=[];
 let depth=0,backgrounds=0;
 const ctx=new Proxy({}, {get(_,key){
  return (...args)=>{
   if(key==='createLinearGradient'){backgrounds++;return {addColorStop(){}}}
   if(key==='save')depth++;
   if(key==='restore')assert(--depth>=0);
   log.push([key,...args]);
  }
 }});
 const canvas={clientWidth:1920,clientHeight:1080,getContext:()=>ctx};
 const window={addEventListener(){},matchMedia:()=>({matches:reduced})};
 vm.runInNewContext(source,{
  window,navigator:{userAgent:old?'Android 6.0':'Desktop'},
  document:{getElementById:()=>canvas},
  Image:class {set src(url){requests.push(url);this.naturalWidth=72}}
 });
 function draw(key,t,cue=0){
  log.length=0;
  window.storyFrame(888,'lab:'+key,t,cue);
  assert.strictEqual(depth,0);
  assert.strictEqual(canvas.width,old?420:900);
  return JSON.stringify(log);
 }
 return {draw,requests,rate:window.storyRate,backgrounds:()=>backgrounds};
}
const dog='room:dog:lamp:side:0';
for(const old of [true,false]){
 const scene=stage(old,false);
 scene.draw(dog,0); // Warm up the static backdrop before comparing poses.
 assert.strictEqual(scene.rate,old?6:12);
 for(const key of [dog,'room:dog:lamp:small:0','room:book:lamp:side:0',
   'room:dog:lamp:talk:1','room:dog:lamp:check:0','room:dog:lamp:share:0']){
  const start=scene.draw(key,.12);
  assert.notStrictEqual(start,'[]');
  assert.strictEqual(scene.draw(key,.12),'[]');
  assert.notStrictEqual(scene.draw(key,.76),start);
  assert.strictEqual(scene.draw(key,.12),start,'seek must restore the same pose');
 }
 assert.strictEqual(scene.backgrounds(),1);
 assert.deepStrictEqual(scene.requests,['library/icons/dog.png','library/icons/lamp.png']);
}
const still=stage(false,true);
assert.strictEqual(still.rate,0);
assert.notStrictEqual(still.draw(dog,.1),'[]');
assert.strictEqual(still.draw(dog,.9),'[]');
console.log('Motion, seeking, sprite reuse, canvas limits and reduced motion passed');
