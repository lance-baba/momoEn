// A check is opt-in. Keep the lesson audio, timers and saved sentence independent.
(function(){
 var modal=el('quiz'),sample=el('sample'),choices=el('options'),next=el('accept');
 var lesson,stage,index,round,points,wasPlaying,answered,miss;
 state.checks=state.checks||{};
 function close(resume){
  speech.stop();sample.pause();modal.hidden=true;
  document.querySelector('main').removeAttribute('inert');
  el('test').focus();if(resume&&wasPlaying)start()
 }
 function replay(){
  speech.stop();sample.pause();
  if(useSpeech(edition=='full',false)){
   speech.speak(questions[round*3+index][2],0,1,{end:function(){},error:function(){
    if(edition=='full')playSample();else el('explain').textContent=missingVoice
   }});
   return
  }
  playSample()
 }
 function playSample(){
  var src='checks/'+(round*3+index)+'-0.mp3';
  if(sample.getAttribute('src')!=src)sample.src=src;
  sample.currentTime=0;
  var promise=sample.play();
  if(promise&&promise.catch)promise.catch(function(e){
   if(e.name!='AbortError')el('listenAgain').textContent='▶ 点击播放'
  })
 }
 function question(){
  answered=false;
  var id=round*3+index,item=questions[id];
  el('quizStep').textContent=stages[stage]+' · 美音 · '+(index+1)+' / 3';
  el('prompt').textContent=item[0];
  el('explain').textContent=group(lesson)==0?'家长读选项，孩子可用动作回应。':'听完选择答案，可以反复听。';
  next.hidden=true;choices.innerHTML='';
  var answers=[0,1,2];
  for(var j=2;j>0;j--){
   var n=Math.floor(Math.random()*(j+1)),swap=answers[n];answers[n]=answers[j];answers[j]=swap
  }
  for(j=0;j<3;j++)(function(pos){
   var b=document.createElement('button');b.textContent=item[1][pos];
   b.onclick=function(){
    if(answered)return;answered=true;speech.stop();sample.pause();
    if(pos==0)points++;else if(miss==null)miss=item[3];
    for(var z=0;z<3;z++){
     choices.children[z].disabled=true;
     if(answers[z]==0)choices.children[z].className='correct'
    }
    if(pos)b.className='wrong';
    el('explain').textContent=(pos?'答案是“'+item[1][0]+'”。':'答对了！')+' '+item[2];
    next.hidden=false;next.textContent=index<2?'下一题':'看结果';next.focus()
   };
   choices.appendChild(b)
  })(answers[j]);
  el('listenAgain').hidden=false;el('listenAgain').textContent='▶ 再听一次';
  el('listenAgain').focus();
  replay()
 }
 function result(){
  speech.stop();sample.pause();
  state.checks[round]=Math.max(state.checks[round]||0,points);
  save();showPath();
  var g=group(lesson),advance=points==3&&stage<2;
  var target=advance?stageStart(g,stage+1):miss!=null?miss:stageStart(g,stage);
  choices.innerHTML='';el('listenAgain').hidden=true;
  el('prompt').textContent='答对 '+points+' / 3 题';
  el('explain').textContent=advance?'可以试试下一阶段。':miss!=null?'建议回听刚才没听清的那一课。':'本组挑战完成，可以关掉字幕再练。';
  next.textContent=miss==null&&stage==2?'返回课程':'听「'+catalog[target][0]+'」';
  next.onclick=function(){
   if(miss==null&&stage==2){close(true);return}
   close(false);select(target,true);el('play').focus()
  };
  next.focus()
 }
 el('listenAgain').onclick=replay;
 sample.onerror=function(){el('explain').textContent='音频加载失败，请重新播放。'};
 el('exitQuiz').onclick=function(){close(true)};
 el('test').onclick=function(){
  if(showing)closePanel();
  lesson=i;stage=level(i);round=group(i)*3+stage;
  wasPlaying=!lessonPaused();pauseLesson();index=0;points=0;miss=null;
  document.querySelector('main').setAttribute('inert','');
  modal.hidden=false;
  next.onclick=function(){index++;if(index<3)question();else result()};
  question()
 };
 modal.onkeydown=function(e){
  if(e.keyCode!=9)return;
  var nodes=modal.querySelectorAll('button:not([hidden]):not([disabled])');
  if(e.shiftKey&&document.activeElement==nodes[0]){e.preventDefault();nodes[nodes.length-1].focus()}
  if(!e.shiftKey&&document.activeElement==nodes[nodes.length-1]){e.preventDefault();nodes[0].focus()}
 }
})();
