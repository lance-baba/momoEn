// Run with node tools/library/story_test.js from the repository root.
// Exercise every cue without decoding images or requiring an audio device.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const assets=new Set();
const ctx=new Proxy({}, {get:(o,k)=> o[k]||function(){
 if(k==='createLinearGradient')return {addColorStop(){}};
 for(const v of arguments)if(typeof v==='number')assert(Number.isFinite(v),k);
}});
const canvas={clientWidth:653,clientHeight:720,getContext:()=>ctx};
const player={
 document:{getElementById:()=>canvas},navigator:{userAgent:'Android 6.0'},
 window:{addEventListener(){}},Image:class {
  set src(url){assets.add(url);this.naturalWidth=128}
 },
 registerLesson(id,rows){player.lessons[id]=rows}
};
function load(path){vm.runInNewContext(fs.readFileSync('dist/'+path,'utf8'),player)}
load('lessons.js');load('catalog.js');load('story.js');
for(const entry of player.catalog.slice(12))load('library/'+entry[1]+'.js');
let count=0;
for(const [id,lesson] of player.lessons.entries()){
 for(const [n,[key]] of lesson.slice(1).entries()){
  for(const t of [0,.42,.76,.99])player.window.storyFrame(id,key,t,n);
  count++;
 }
}
for(const asset of assets)assert(fs.existsSync('dist/'+asset),asset);
console.log(player.lessons.length,'lessons,',count,'cues,',assets.size,'assets');
