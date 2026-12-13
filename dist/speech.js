// Only use installed American voices. No default voice or network synthesis.
var edition=document.documentElement.getAttribute('data-edition')||'full';
var speech=(function(){
 var engine,voices=[],active=null,alarm=0;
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
 function pick(second){
  var first,other,female=/female|samantha|zira|jenny|ava\b|joanna|allison/i;
  var male=/\b(male|alex|david|mark|guy|tom|daniel|fred|aaron)\b/i;
  voices.forEach(function(v){
   if(!first&&female.test(v.name))first=v;
   if(!other&&male.test(v.name))other=v
  });
  first=first||voices.filter(function(v){return v!==other})[0]||voices[0];
  if(!second)return first;
  return other&&other!==first?other:voices.filter(function(v){return v!==first})[0]||first
 }
 function stop(){
  clearTimeout(alarm);
  if(!active)return;
  active=null;
  try{engine.cancel()}catch(e){}
 }
 function speak(text,role,speed,events){
  stop();
  function fail(reason){stop();events.error(reason)}
  function launch(){
   clearTimeout(alarm);
   if(!scan().length){fail('missing');return}
   try{
    var u=new SpeechSynthesisUtterance(text);
    active=u;u.lang='en-US';u.voice=pick(role==2);u.rate=speed;
    u.onstart=function(){
     if(u!==active)return;
     clearTimeout(alarm);
     alarm=setTimeout(function(){if(u===active)fail('timeout')},Math.max(30000,text.length*280));
     if(events.begin)events.begin()
    };
    u.onboundary=function(e){
     if(u===active&&events.word&&e.charIndex>=0)events.word(e.charIndex/text.length)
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
  if(engine&&!scan().length)alarm=setTimeout(launch,1200);
  else launch()
 }
 if(engine&&engine.addEventListener)engine.addEventListener('voiceschanged',function(){
  scan();if(typeof updateVoice=='function'&&typeof state=='object')updateVoice()
 });
 scan();
 return {stop:stop,speak:speak,scan:scan,pick:pick}
})();

var reading=false,narrating=false,lineIndex=0,lineStart=0,lineProgress=0,lineSpeed=1;
var missingVoice='没有可用的本地美音。请安装英语（美国）离线语音包，或选择带录音的精选故事。';
function useSpeech(recorded,featured){
 if(!recorded)return true;
 if(state.voice=='local')return true;
 if(state.voice=='recorded'||featured)return false;
 return speech.scan().length>0
}
function recordedClip(k){
 return !textOnly[k]&&(edition=='full'||(edition=='hybrid'&&k>=536))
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
  (list.length?first.name+(first!==second?' / '+second.name:'（单声）'):'未检测到本地美音')
}
function lessonPaused(){return reading?!narrating:a.paused}
function pauseLesson(){
 if(!reading){a.pause();return}
 if(narrating)speech.stop();
 narrating=false;lineStart=0;lineProgress=0;
 paint();remember();el('play').textContent=playLabel()
}
function loadSound(){
 reading=useSpeech(hasRecording(),state.album!=null||i>=536);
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
 return bank[n]+len*Math.min(.995,Math.max(lineProgress,elapsed/len))
}
function seekLine(n){
 var resume=narrating;
 if(resume)speech.stop();
 lineIndex=n;lineProgress=0;lineStart=0;syncStory();remember();
 if(resume)readLine()
}
function beginReading(){
 if(narrating)return;
 narrating=true;finished=false;current=-1;
 el('play').textContent='Ⅱ 暂停';note('');
 readLine()
}
function readLine(){
 if(!narrating||!lessons[i])return;
 var bank=timeline(),track=cut();
 lineIndex=Math.min(lineIndex,bank.length-2);
 var n=lineIndex+((track&&track[0])||0),row=lessons[i][n+1];
 var parts=row[0].split(':'),role=parts[0]=='lab'?parts[5]:parts[0]=='talk'?parts[2]:speakers[i]?speakers[i].charAt(n):0;
 var requested=Date.now();
 lineStart=0;lineProgress=0;lineSpeed=rate();paint();
 var pace=/^v15-/.test(catalog[i][1])?[.58,.66,.78,.84][group(i)]:1;
 speech.speak(row[1],role,lineSpeed*pace,{
  begin:function(){lineStart=Date.now();updateVoice();paint()},
  word:function(fraction){lineProgress=fraction},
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
   var from=bank[lineIndex],to=bank[lineIndex+1],key=day(0);
   listened+=to-from;
   if(!track||track[1])hearWord(i,from,to,track&&track[1]);
   state.days[key]=(state.days[key]||0)+seconds;
   if(goal>0)remaining-=seconds;
   lineStart=0;lineProgress=0;
   if(lineIndex+2>=bank.length){
    narrating=false;lineIndex=0;completeLesson();return
   }
   lineIndex++;syncStory();remember();
   if(goal>0&&remaining<=0){finish();return}
   readLine()
  }
 })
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
