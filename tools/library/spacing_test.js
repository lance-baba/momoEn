const fs=require('fs'), vm=require('vm'), assert=require('assert');
const player={state:{words:{}},i:0,save(){},el(){return {}},group:k=>player.catalog[k][4]};
for (let file of ['catalog','practice','spacing'])
 vm.runInNewContext(fs.readFileSync('dist/'+file+'.js','utf8'),player);
let day=20400;
player.studyDay=()=>day;
const {tasks,groups,catalog,dueWords,rateWord,hearWord}=player;
assert.equal(catalog.length,536);
assert.equal(tasks.length,catalog.length);
assert.equal(new Set(groups.flat()).size,catalog.length);
for(const [k,task] of tasks.entries()){
 assert.equal(task[2][0],k);
 assert.notEqual(task[3][0],k);
 for (let [id,start,end,en] of task.slice(2)){
  assert(start>=0&&end<=catalog[id][2][0]&&end>start);
  assert(en.toLowerCase().match(/[a-z]+/g).includes(task[1].toLowerCase()),k);
 }
}
const [,start,end]=tasks[0][2];
hearWord(0,0,start);assert(!Object.keys(player.state.words).length);
hearWord(0,start,end);
assert.equal(dueWords(0).length,0);
day++;assert.equal(dueWords(0).length,1);
assert.equal(dueWords(1).length,0);
for(const wait of [3,7,14,30,30]){
 assert.equal(rateWord(0,true),wait);assert.equal(rateWord(0,true),wait);
 day+=wait-1;assert.equal(dueWords(0).length,0);
 day++;assert.equal(dueWords(0).length,1);
}
assert.equal(rateWord(0,false),1);
day++;assert.equal(dueWords(0).length,1);
console.log('Validated all lesson pairs, enrollment, due dates, repeat ratings and reset');
