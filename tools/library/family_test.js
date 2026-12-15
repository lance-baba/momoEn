// Curated family listening must remain closed over every transition and difficulty.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const env={duration:n=>String(n),state:{plays:{},visits:{},storyLevel:{}},group:k=>env.catalog[k][4]};
for(const f of ['catalog','dialogues','studio','family','marks'])vm.runInNewContext(fs.readFileSync('dist/'+f+'.js','utf8'),env);
const {albums,familyTypes,state}=env;
const approved=[0,1,2,3,4,5,6,7,8,9,11,32,34,36,38,42,46,48,50,72,73,85,88,97,99,526,527,528,529,530,531,532,533,534,535];
approved.push(76,77,82,86,90,93,94,95,96,98,100,101);
for(let k=536;k<env.catalog.length;k++)approved.push(k);
approved.sort((a,b)=>a-b);
for(const [g,q] of env.collections.entries()){
 assert(q.every(k=>env.group(k)===g&&approved.includes(k)));
 assert.equal(q.length,new Set(q).size);
 assert(env.collectionSeconds[g]>=72000);
 state.album='all';env.i=q[0];
 assert.deepStrictEqual(env.listeningQueue(),q);
 console.log(g,q.length,env.collectionSeconds[g]);
}
assert.deepStrictEqual(Object.keys(familyTypes).map(Number),approved);
for (const off of [false,true]){
 state.off=off;
 for(const [n,album] of albums.entries()){
  state.album=n;
  assert(env.albumInfo(n).includes(album[3]));
  for(const k of album[1]){
   env.i=k;
   assert(env.introductions[k]&&!env.needsPicture(k));
   assert.deepStrictEqual(env.listeningQueue(),album[1]);
   for(const level of [null,0,1,2,3,4,5,6]){
    state.storyLevel[env.group(k)]=level;
    const next=env.nextAlbum(k);
    assert(next!==n && albums[next][1][0]!==k);
    assert(albums[next][1].every(x=>approved.includes(x)));
   }
  }
 }
 state.favorites=env.catalog.map((_,k)=>k);state.frequent=[322,52,102,430];state.album='saved';
 assert.deepStrictEqual(Array.from(env.listeningQueue()),approved);
}
for(const [key,[first,start,marks]] of Object.entries(env.dialogues)){
 env.registerLesson=(k,rows,[bank])=>{
  assert.equal(+key,k);assert.equal(start,bank[first]);
  assert(rows.slice(1+first,first+marks.length).every(row=>/^talk:[a-z]+:[12]$/.test(row[0])));
  assert(rows[marks.length+first][0].endsWith(':3'));
  marks.forEach((v,n)=>assert(Math.abs(v+start-bank[n+first])<.001));
 };
 vm.runInNewContext(fs.readFileSync('dist/library/'+env.catalog[key][1]+'.js','utf8'),env);
}
console.log(albums.length,'albums,',approved.length,'stories, safe recommendations and dialogue cuts checked');

// Audit the audio actually heard in family mode, excluding intro and practice lines.
env.studyDay=()=>20601;
env.mode=0;
env.dueWords=()=>[];
state.plans={};state.storyLevel={};state.favorites=[];
for(const [g,q] of env.collections.entries()){
 const seen=new Set(),stories=new Set();
 let recorded=0,estimate=0,unique=0;
 for(const k of q){
  let rows=env.lessons&&env.lessons[k],marks=env.timings[0][k];
  if(k<12){
   if(!env.lessons)vm.runInNewContext(fs.readFileSync('dist/lessons.js','utf8'),env);
   rows=env.lessons[k];
  }else{
   env.registerLesson=(id,data,tracks)=>{assert(id===k);rows=data;marks=tracks[0]};
   vm.runInNewContext(fs.readFileSync('dist/library/'+env.catalog[k][1]+'.js','utf8'),env)
  }
  const clip=env.studio[k],bank=clip?clip[2]:marks,offset=clip?clip[0]:0;
  const text=rows.slice(1+offset,bank.length+offset).map(r=>r[1].toLowerCase().replace(/[^a-z0-9]/g,''));
  const story=text.join('');
  assert(!stories.has(story));stories.add(story);
  const seconds=env.storySeconds(k);
  if(env.textOnly[k])estimate+=seconds;else recorded+=seconds;
  text.forEach((t,j)=>{
   if(!seen.has(t))unique+=bank[j+1]-bank[j];
   seen.add(t)
  });
 }
 console.log(g,'recorded',recorded.toFixed(1),'estimated',estimate.toFixed(1),'deduped',unique.toFixed(1));
 assert(unique>=72000);
 env.i=q[0];state.band=0;
 const list=env.buildDaily(g);
 assert(list.every(k=>q.includes(k))&&new Set(list).size==list.length);
 state.plays[q[0]]=1;state.favorites=[q[0]];
 env.dueWords=()=>[{k:q[1]}];
 assert.deepEqual(Array.from(env.buildDaily(g).slice(0,2)),q.slice(0,2));
 state.favorites=[];env.dueWords=()=>[];
 env.mode=1;
 assert(env.buildDaily(g).every(k=>env.calm(albums[env.albumFor(k)])));
 env.mode=0;
 env.edition='hybrid';env.speech={scan:()=>[]};
 for(state.band=0;state.band<6;state.band++){
  const ids=env.buildDaily(g);
  assert(ids.length&&ids.every(k=>!env.textOnly[k]&&q.includes(k)));
  assert(!env.textOnly[albums[env.nextAlbum(q[0])][1][0]])
 }
 delete env.speech
}

// Sequels open in order, with an explicit exception for readers already in a later volume.
for(const chain of env.storyChains){
 for(let j=1;j<chain.length;j++){
  const older=env.volumeAlbum(chain[j-1]),newer=env.volumeAlbum(chain[j]);
  const list=albums[older][1],last=list.at(-1);
  state.visits={};state.plays={};state.home={};
  assert(!env.volumeReady(newer));
  assert.equal(env.continueVolume(older,list[0]),null);
  assert.equal(env.continueVolume(older,last),newer);
  env.edition='hybrid';env.speech={scan:()=>[]};
  assert.equal(env.continueVolume(older,last),null);
  delete env.speech;
  state.plays[last]=1;
  assert(env.volumeReady(newer));
 }
}
console.log('Verified multi-volume listening orders and the local voice gate');

// Make the first ten slots visible even in a short session. One old episode
// in a series makes its unplayed sequels related, without unlocking later books.
state.plays={};state.visits={};state.home={};state.favorites=[];state.band=0;
const realTime=env.storySeconds;
env.storySeconds=()=>35;
for (const [g,q] of env.collections.entries()){
 const pool=albums.filter(a=>env.group(a[1][0])===g && !env.previousVolume[albums.indexOf(a)]);
 const known=new Set(),done=new Set();
 for(const a of pool){
  if(done.size>=8 && known.size-done.size>=5)break;
  for(const k of a[1])known.add(k);
  for(const k of a[1].slice(0,Math.max(1,a[1].length-2))){
   done.add(k);state.plays[k]=1
  }
 }
 for (let m=0;m<3;m++){
  state.mix=m;
  const list=Array.from(env.buildDaily(g));
  const categories=list.slice(0,10).map(k=>done.has(k)?0:known.has(k)?1:2);
  assert.equal(categories.join(''),env.cycles[m]);
  assert.equal(new Set(list).size,list.length);
  assert(list.every(k=>q.includes(k)));
 }
}
env.storySeconds=realTime;
console.log('All three mixes verified for each age group');

// The guide links to albums with translations for every spoken caption.
const guide=fs.readFileSync('dist/guide.html','utf8');
const player=fs.readFileSync('dist/player.js','utf8');
const links=['hello','woods','dino','kitchen','bay','friends'];
const translated=new Set();
let cueCount=0;
for(const link of links){
 assert(guide.includes('index.html#'+link+'"'),link);
 const n=player.match(new RegExp("'#"+link+"':(\\d+)"))[1];
 for(const k of albums[n][1]){
  assert(!translated.has(k)&&env.lineCaptions[k],k);
  translated.add(k);
  env.registerLesson=(id,rows,[marks])=>{
   assert.equal(id,k);
   assert.equal(marks.length,rows.length);
   for(const [,en,zh] of rows.slice(1)){
    assert(en.trim()&&/[一-鿿]/.test(zh),k);
    cueCount++;
   }
  };
  vm.runInNewContext(fs.readFileSync('dist/library/'+env.catalog[k][1]+'.js','utf8'),env)
 }
}
assert.equal(translated.size,33);
console.log(translated.size,'stories with',cueCount,'paired captions in the six new guide links');
