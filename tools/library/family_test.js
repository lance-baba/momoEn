// Curated family listening must remain closed over every transition and difficulty.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const env={duration:n=>String(n),state:{plays:{},visits:{},storyLevel:{}},group:k=>env.catalog[k][4]};
for(const f of ['catalog','dialogues','studio','family'])vm.runInNewContext(fs.readFileSync('dist/'+f+'.js','utf8'),env);
const {albums,familyTypes,state}=env;
const approved=[0,1,2,3,4,6,7,8,9,11,32,34,36,38,42,46,48,50,72,73,85,88,97,99,526,527,528,529,530,531,532,533,534,535];
approved.push(76,77,82,86,90,93,94,95,96,98,100,101);
for(let k=536;k<630;k++)approved.push(k);
approved.sort((a,b)=>a-b);
for(const [g,q] of env.collections.entries()){
 assert(q.every(k=>env.group(k)===g&&approved.includes(k)));
 assert.equal(q.length,new Set(q).size);
 assert(env.collectionSeconds[g]>=1800);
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
