// Only use installed American voices. No default voice or network synthesis.
var edition=document.documentElement.getAttribute('data-edition')||'full';
var speech=(function(){
 var engine,voices=[],active=null,alarm=0,pending=null;
 try{if(window.SpeechSynthesisUtterance)engine=window.speechSynthesis}catch(e){}
 function scan(){
  voices=[];
  try{
   voices=engine.getVoices().filter(function(v){
    return v.localService===true&&/^en[-_]US$/i.test(v.lang)
   })
  }catch(e){}
  return voices
 }
 function quality(v){
  var name=v.name+' '+(v.voiceURI||'');
  if(/premium|neural|natural|臻选|自然/i.test(name))return 3;
  if(/enhanced|high[ -]?quality|高质量|增强/i.test(name))return 2;
  return /compact|espeak|novelty|精简/i.test(name)?0:1
 }
 function voiceKey(v){return v.voiceURI||v.name}
 function choose(first){
  var female=/female|samantha|zira|jenny|ava\b|joanna|allison|susan|aria\b/i;
  var male=/\b(male|alex|david|mark|guy|tom|fred|aaron|evan|nathan)\b/i;
  function gender(v){return female.test(v.name)?1:male.test(v.name)?-1:0}
  var wanted=first?(gender(first)||1)*-1:1;
  // Prefer fidelity, then contrast between speakers. Engines can reorder voices on each scan.
  function score(v){return 4*quality(v)+wanted*gender(v)}
  var best;
  voices.forEach(function(v){
   if(first&&voiceKey(v)===voiceKey(first))return;
   if(!best||score(v)>score(best)||score(v)===score(best)&&voiceKey(v)<voiceKey(best))best=v
  });
  return best||first
 }
 function pick(second){
  var first=choose();
  return second&&first?choose(first):first
 }
 function stop(){
  clearTimeout(alarm);pending=null;
  if(!active)return;
  active=null;
  try{engine.cancel()}catch(e){}
 }
 function speak(text,role,speed,events,expressive){
  stop();
  function fail(reason){stop();events.error(reason)}
  function launch(){
   if(pending!==launch)return;
   clearTimeout(alarm);pending=null;
   if(!scan().length){fail('missing');return}
   try{
    var u=new SpeechSynthesisUtterance(text);
    active=u;u.lang='en-US';u.voice=pick(role==2);u.rate=speed;
    if(expressive&&Number(role)){
     // Keep the punctuation intact for native prosody and give dialogue a little room.
     if(/[?]["”’']*$/.test(text))u.rate=speed*.96;
     else if(/!["”’']*$/.test(text))u.rate=speed*1.03;
     if(role==1)u.pitch=1.06;
     else if(u.voice===pick(false))u.pitch=.94
    }
    var started=false,lastOffset=-1;
    u.onstart=function(){
     if(u!==active||started)return;
     started=true;
     clearTimeout(alarm);
     alarm=setTimeout(function(){if(u===active)fail('timeout')},Math.max(30000,text.length*280));
     if(events.begin)events.begin()
    };
    u.onboundary=function(e){
     if(u!==active||!events.word||!(typeof e.charIndex=='number'&&e.charIndex>lastOffset&&e.charIndex<text.length))return;
     lastOffset=e.charIndex;
     if(!started)u.onstart();
     if(u===active)events.word(lastOffset/text.length,lastOffset)
    };
    u.onend=function(){
     if(u!==active)return;
     clearTimeout(alarm);active=null;events.end()
    };
    u.onerror=function(e){if(u===active)fail(e.error)};
    alarm=setTimeout(function(){if(u===active)fail('timeout')},6500);
    engine.speak(u)
   }catch(e){fail('failed')}
  }
  // Some browsers publish the local voice list asynchronously.
  pending=launch;
  if(engine&&!scan().length)alarm=setTimeout(launch,1200);
  else launch()
 }
 if(engine&&engine.addEventListener)engine.addEventListener('voiceschanged',function(){
  if(scan().length&&pending)pending();
  if(typeof updateVoice=='function'&&typeof state=='object')updateVoice()
 });
 scan();
 return {stop:stop,speak:speak,scan:scan,pick:pick}
})();

var reading=false,narrating=false,lineIndex=0,lineStart=0,lineProgress=0,lineSpeed=1,readingSpan=null;
var missingVoice='没有可用的本地美音。请安装英语（美国）离线语音包，或选择带录音的精选故事。';
function useSpeech(recorded,featured){
 if(!recorded)return true;
 if(state.voice=='local')return true;
 if(state.voice=='recorded'||featured)return false;
 return speech.scan().length>0
}
function recordedClip(k){
 return !textOnly[k]&&(edition=='full'||(edition=='hybrid'&&(k>=536||k===5)))
}
function hasRecording(){
 return recordedClip(i)||(edition=='hybrid'&&!!cut())
}
function updateVoice(){
 var list=speech.scan(),first=speech.pick(false),second=speech.pick(true);
 var version=edition=='text'?'轻量版':edition=='hybrid'?'混合版':'完整版';
 var label=edition=='text'?'系统朗读':state.voice=='local'?'系统朗读':state.voice=='recorded'?'优先录音':'自动选择';
 el('voice').textContent='语音 · '+label+' ▾';
 el('voiceInfo').textContent=version+' · 当前使用'+(reading?'系统朗读':(cut()||i>=536)?'高清美音':'课程录音')+' · '+
  (list.length?first.name+(first!==second?' / '+second.name:'（单音色）'):'未检测到本地美音')
}
function lessonPaused(){return reading?!narrating:a.paused}
function pauseLesson(){
 if(!reading){a.pause();return}
 if(narrating){
  syncStory();
  if(readingSpan&&lineStart&&current>=lineIndex)lineIndex=current;
  speech.stop()
 }
 readingSpan=null;narrating=false;lineStart=0;lineProgress=0;
 paint();remember();el('play').textContent=playLabel()
}
function loadSound(){
 readingSpan=null;reading=useSpeech(hasRecording(),state.album!=null||i>=536);
 if(reading){
  if(a.hasAttribute('src')){a.removeAttribute('src');a.load()}
  lineIndex=resumeAt;resumeAt=0;lineProgress=0;lineStart=0
 }else a.src=cut()?'listen/'+i+'.mp3':sourceFor(i);
 updateVoice()
}
function speechTime(bank){
 if(!bank)return 0;
 var n=Math.min(lineIndex,bank.length-2),len=bank[n+1]-bank[n];
 // Animate inside the current line only. The engine alone advances the caption.
 var elapsed=lineStart?(Date.now()-lineStart)*lineSpeed/1000:0;
 if(readingSpan&&lineStart){
  var span=readingSpan;
  if(span.boundary!==null){
   // Sentence-only events can be many seconds apart. Resume estimation after a gap.
   var drift=Math.max(0,Date.now()-span.boundaryAt-1000)*lineSpeed/1000;
   return Math.min(bank[span.end]-.001,span.boundary+drift)
  }
  // Some offline engines supply no word events. Keep captions moving using the cue clock.
  return Math.min(bank[span.end]-.001,bank[n]+elapsed)
 }
 return bank[n]+len*Math.min(.995,Math.max(lineProgress,elapsed/len))
}
function seekLine(n){
 var resume=narrating;
 if(resume)speech.stop();
 readingSpan=null;lineIndex=n;lineProgress=0;lineStart=0;syncStory();remember();
 if(resume)readLine()
}
function beginReading(){
 if(narrating)return;
 narrating=true;finished=false;current=-1;
 el('play').textContent='Ⅱ 暂停';note('');
 readLine()
}
function makeReadingSpan(rows,bank,start,role,parts){
 var text=rows[start+1][1],end=start+1,offsets=[0];
 function complete(t){return /[.!?…]["”’')]*$/.test(t)}
 while(end<bank.length-1){
  var row=rows[end+1],next=row[0].split(':');
  if(next[0]!='lab'||Number(next[5])!==role||next[1]!==parts[1])break;
  // A change of translation is not a change of narrator or paragraph.
  if(lineCaptions[i]&&rows===lessons[i]){
   if(sections[i].some(function(part){return part[0]===end}))break
  }else if(row[2]!==rows[start+1][2])break;
  // A caption may end mid-sentence. Give its continuation extra room, but avoid
  // starting a new fragment after a full stop or running through a question.
  var closed=complete(text);
  if(closed&&(!complete(row[1])||/[?!…]["”’')]*$/.test(text)))break;
  if(bank[end+1]-bank[start]>(closed?13:19)||text.length+1+row[1].length>(closed?230:300))break;
  offsets.push(text.length+1);
  text+=' '+row[1];end++
 }
 return {text:text,end:end,offsets:offsets,boundary:null}
}
function readLine(){
 if(!narrating||!lessons[i])return;
 var bank=timeline(),track=cut();
 lineIndex=Math.min(lineIndex,bank.length-2);
 var n=lineIndex+((track&&track[0])||0),row=lessons[i][n+1];
 var parts=row[0].split(':'),role=parts[0]=='lab'?parts[5]:parts[0]=='talk'?parts[2]:speakers[i]?speakers[i].charAt(n):0;
 var requested=Date.now(),startIndex=lineIndex;
 var story=/^v(1[5-7]|21)-/.test(catalog[i][1]);
 // A short span keeps natural phrasing while limiting how long engines must speak at once.
 var span=story&&(goal<=0||remaining>21/rate())&&parts[0]=='lab'?makeReadingSpan(lessons[i],bank,lineIndex,Number(role),parts):null;
 readingSpan=span;
 lineStart=0;lineProgress=0;lineSpeed=rate();paint();
 var pace=story?[.58,.66,.78,.84][group(i)]:1;
 speech.speak(span?span.text:row[1],role,lineSpeed*pace,{
  begin:function(){lineStart=Date.now();updateVoice();paint()},
  word:function(fraction,offset){
   lineProgress=fraction;
   if(!span||offset<=0)return;
   var j=span.offsets.length-1;
   while(j>0&&offset<span.offsets[j])j--;
   var n=startIndex+j,next=span.offsets[j+1]||span.text.length;
   var progress=Math.min(.995,(offset-span.offsets[j])/(next-span.offsets[j]));
   var previous=current;
   span.boundaryAt=Date.now();
   span.boundary=bank[n]+(bank[n+1]-bank[n])*progress;
   syncStory();
   if(current!==previous)remember()
  },
  error:function(reason){
   pauseLesson();
   if(hasRecording()){
    reading=false;resumeAt=lineIndex;last=0;
    a.src=track?'listen/'+i+'.mp3':sourceFor(i);speed();updateVoice();
    note('系统朗读不可用，已切换到录音。');start()
   }else{
    note(reason=='missing'?missingVoice:'朗读中断，请点播放从本句重试。');
    if(reason=='missing')el('title').textContent='需安装美国英语离线语音，或选择带录音的故事';
    el('play').textContent='▶ 重试'
   }
  },
  end:function(){
   var seconds=Math.max(0,(Date.now()-(lineStart||requested))/1000);
   var endIndex=span?span.end:startIndex+1;
   var from=bank[startIndex],to=bank[endIndex],key=day(0);
   listened+=to-from;
   if(!track||track[1])hearWord(i,from,to,track&&track[1]);
   state.days[key]=(state.days[key]||0)+seconds;
   if(goal>0)remaining-=seconds;
   readingSpan=null;lineStart=0;lineProgress=0;
   if(endIndex>=bank.length-1){
    narrating=false;lineIndex=0;completeLesson();return
   }
   lineIndex=endIndex;syncStory();remember();
   if(goal>0&&remaining<=0){finish();return}
   readLine()
  }
 },story)
}
function voiceMenu(){
 var items=edition=='text'?['系统朗读']:['自动选择','系统朗读','优先录音'];
 menu('voice',items,edition=='text'?0:state.voice=='local'?1:state.voice=='recorded'?2:0,function(choice){
  var resume=!lessonPaused(),pos=resumeAt||Math.max(current,0);
  pauseLesson();state.voice=edition=='text'?'local':['auto','local','recorded'][choice];
  save();resumeAt=pos;current=-1;last=0;loadSound();speed();paint();note('');
  if(resume)start()
 },edition=='text'?'轻量版不含录音，需要设备提供本地美音。':'自动选择优先用高清录音播放精选，其余内容优先用本地美音。缺少录音的内容始终用系统朗读。暂停后从当前句重新开始。')
}
