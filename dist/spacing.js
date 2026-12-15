// Compare local calendar dates, including days that cross a daylight-saving change.
function studyDay(){
 var d=new Date();
 return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)
}
function wordKey(k){return catalog[k][4]+'-'+tasks[k][1].toLowerCase()}
function dueWords(g){
 var result=[],today=studyDay(),key,card;
 for(key in state.words){
  card=state.words[key];
  if(card&&card.due<=today&&tasks[card.k]&&catalog[card.k][4]==g&&wordKey(card.k)==key)result.push(card)
 }
 result.sort(function(a,b){return a.due-b.due||a.k-b.k});
 return result
}
function showDue(){
 var n=dueWords(group(i)).length;
 el('practice').textContent=n?'复习 '+n:'练一练'
}
function rateWord(k,known){
 var key=wordKey(k),card=state.words[key],today=studyDay(),gaps=[1,3,7,14,30];
 if(known&&card&&card.due>today)return card.due-today;
 var level=known&&card?Math.min(card.level+1,gaps.length-1):0;
 state.words[key]={k:k,level:level,due:today+gaps[level]};
 save();showDue();return gaps[level]
}
// Only count real playback over the focus sentence. Seeking or merely opening
// a lesson must not add a word to the queue.
var heard=0,tracked=false;
function hearWord(k,from,to,focus){
 if(tracked)return;
 var clip=tasks[k][2],a0=focus?focus[0]:clip[1],b0=focus?focus[1]:clip[2];
 heard+=Math.max(0,Math.min(to,b0)-Math.max(from,a0));
 if(heard>=(b0-a0)*.75){
  tracked=true;
  state.exposure=state.exposure||{};
  state.exposure[k]=true;
  if(!state.words[wordKey(k)])rateWord(k,false)
 }
}
