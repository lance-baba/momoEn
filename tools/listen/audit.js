// node tools/listen/audit.js /path/to/v26/dist > review.csv
const fs=require('fs'),vm=require('vm'),assert=require('assert');
function load(root){
 const e=vm.createContext({});
 function run(file){vm.runInContext(fs.readFileSync(root+'/'+file+'.js','utf8'),e)}
 for(const file of ['catalog','dialogues','studio','lessons','family','marks'])run(file);
 const result=new Map();
 for(const [g,ids] of e.collections.entries())for(const k of ids){
  let data=e.lessons[k],bank=e.timings[0][k];
  if(k>=12){
   e.registerLesson=(id,rows,[marks])=>{assert.equal(id,k);data=rows;bank=marks};
   run('library/'+e.catalog[k][1]);
  }
  const clip=e.studio[k],start=clip?clip[0]:0;
  if(clip)bank=clip[2];
  const rows=data.slice(1+start,start+bank.length);
  assert(rows.length===bank.length-1 && rows.length && bank[0]===0,k);
  assert(rows.every(([cue,en,zh],j)=>cue&&en.trim()&&zh.trim()&&bank[j]<bank[j+1]),k);
  const lines=rows.map(r=>r[1]);
  const en=lines.join(' ').replace(/\s+/g,' ').trim();
  const broken=lines.filter(s=>/\b(?:Mr|Mrs|Dr|Ms|Prof|St)\.$/.test(s)).length;
  result.set(k,{g,title:data[0],intro:e.introductions[k],lines:lines.join('\n'),en,broken,
   repeated:lines.length-new Set(lines).size,count:en.split(' ').length});
 }
 return result;
}
const old=load(process.argv[2]),current=load('dist');
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a);
const first=new Set([32,34,48,...range(642,649),...range(674,678),...range(694,696),...range(708,710),...range(1114,1120)]);
const second=new Set([...range(0,4),...range(526,531),...range(650,657),...range(666,673),...range(679,683),...range(689,693),...range(704,707),...range(711,713)]);
const counts={},batches={},seen=new Set();
let before=0,after=0;
function csv(row){console.log(row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(','))}
process.stdout.write('\ufeff');
csv(['年龄','编号','标题','校订批次','本轮改动（与第26版对比）','英文词数','重复整行数（含儿歌和对白）','称谓行尾数']);
for(const [k,r] of current){
 const prev=old.get(k);
 assert(prev.g===r.g&&r.intro&&!seen.has(r.en),k);
 seen.add(r.en);
 const batch=first.has(k)?25:second.has(k)?26:27;
 batches[batch]=(batches[batch]||0)+1;
 const edits=[];
 if(prev.en!==r.en)edits.push('英文正文或标点');
 else if(prev.lines!==r.lines)edits.push('断句');
 if(prev.intro!==r.intro)edits.push('简介');
 if(!edits.length)edits.push('检查后保留');
 const label=edits.join('、');
 counts[label]=(counts[label]||0)+1;
 before+=prev.broken;after+=r.broken;
 csv([['0–3岁','4–6岁','7–12岁','13–15岁'][r.g],k,r.title,batch,label,r.count,r.repeated,r.broken]);
}
console.error({counts,batches,before,after});
assert.equal(current.size,957);
assert.equal(batches[27],884);
assert.equal(after,0);
