"""Exercise the two actual ZIPs with deterministic browser speech events."""
from pathlib import Path
import sys, zipfile, mimetypes
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

mock = """
window.voiceList=[
 {lang:'en-US',localService:false,name:'Cloud'},
 {lang:'en-GB',localService:true,name:'British'},
 {lang:'en_US',localService:true,name:'David'},
 {lang:'en-US',localService:true,name:'Samantha'}
];
window.SpeechSynthesisUtterance=function(text){this.text=text};
Object.defineProperty(window,'speechSynthesis',{value:{
 addEventListener:(type,fn)=>{if(type==='voiceschanged')window.publishVoices=fn},
 getVoices:()=>voiceList, cancel:()=>{window.said=null},
 speak:u=>{window.said=u;u.onstart()}
}});
"""
def serve(route):
    name=urlparse(route.request.url).path[1:] or 'index.html'
    if name not in archive.namelist():
        errors.append(name)
        route.abort()
        return
    body=archive.read(name)
    hdr={'Accept-Ranges':'bytes','Content-Type':mimetypes.guess_type(name)[0] or 'application/octet-stream'}
    requested=route.request.headers.get('range')
    if requested:
        offset=int(requested.split('=')[1].split('-')[0])
        hdr['Content-Range']=f'bytes {offset}-{len(body)-1}/{len(body)}'
        route.fulfill(status=206,body=body[offset:],headers=hdr)
    else:
        route.fulfill(body=body,headers=hdr)

with sync_playwright() as api:
    browser=api.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    for edition in ['text','hybrid']:
        archive=zipfile.ZipFile(Path(sys.argv[1])/('momoEn-'+edition+'.zip'))
        errors=[]
        t=browser.new_page()
        t.add_init_script(mock)
        t.on('pageerror',lambda error:errors.append(str(error)))
        t.route('**/*',serve)
        t.set_default_timeout(4500)
        t.goto('http://localhost:3000/')
        js=t.evaluate
        wait=t.wait_for_function
        if edition=='hybrid':
            wait("!reading && a.src.endsWith('/listen/3.mp3') && a.currentTime>0")
            t.click('#settings')
            t.click('#voice')
            t.locator('#panel button').nth(1).click()
        wait("reading && narrating && window.said && said.text===el('en').textContent")
        js("pickAlbum(2)")
        wait("i===526 && current===0 && window.said && said.voice.name==='David'")
        js('window.previous=said;said.onend()')
        assert js("current==1 && said.text===el('en').textContent && said.voice.name=='Samantha'")
        js("previous.onend();said.onboundary({charIndex:5})")
        assert js('current==1 && lineProgress>0')
        t.click('#play')
        assert js('lessonPaused() && !said && !frameTimer')
        t.click('#forward')
        t.click('#play')
        assert js("current==2 && said.text===el('en').textContent")
        t.reload()
        wait("i===526 && current===2 && window.said && said.text===el('en').textContent")
        js("timer(-2);seekLine(timeline().length-2);said.onend()")
        assert js("i===526 && finished && lessonPaused()")
        js('start();seekLine(timeline().length-2);said.onend()')
        wait("i===527 && current===0 && window.said")
        js("select(322,true)")
        wait("current===0 && window.said && said.text===el('en').textContent")
        js("el('practice').click()")
        assert js("lessonPaused() && said.text==tasks[i][2][3]")
        js("closePanel();el('test').click()")
        assert js("lessonPaused() && said.text===questions[group(i)*9+level(i)*3][2]")
        js("el('exitQuiz').click();timer(2);remaining=.01;lineStart-=1000;said.onend()")
        assert js('finished && lessonPaused() && current==1')
        js('window.said=null;voiceList=voiceList.slice(0,2);start()')
        wait("lessonPaused() && el('notice').textContent.includes('本地美音')")
        assert js('!said')
        js("voiceList.push({lang:'en-US',localService:true,name:'US'});start()")
        wait("said && said.voice.name==='US'")
        js('pickAlbum(2)')
        wait('current===0 && window.said')
        js("said.onerror({error:'synthesis-failed'})")
        if edition=='hybrid':
            wait("!reading && a.src.endsWith('/listen/526.mp3') && a.currentTime>0")
        else:
            assert js("lessonPaused() && !a.hasAttribute('src')")
        js("state.voice='auto';timer(0);select(3,false,false,0,1)")
        t.click('#longPlay')
        t.locator('#panel button').first.click()
        wait("i===633 && current===0 && !lessonPaused()")
        t.click('#chapters')
        t.locator('#panel button').nth(1).click()
        wait("i===633 && current===10 && !lessonPaused()")
        t.click('#chapters')
        t.locator('#panel button').filter(has_text='城市的回礼').click()
        wait("i===635 && current===13 && reading && said.text===el('en').textContent")
        t.click('#today')
        wait("state.album==='today' && reading && window.said && current===0")
        assert js("rounds===listeningQueue().length && said.rate===.66")
        js("window.daily=JSON.stringify(listeningQueue());window.completed=i;seekLine(timeline().length-2);said.onend()")
        wait("i===listeningQueue()[1] && current===0")
        assert js("JSON.stringify(listeningQueue())===daily && storyPosition(completed)===0")
        t.reload()
        wait("state.album==='today' && i===listeningQueue()[1] && current===0 && window.said")
        t.click('#settings')
        t.click('#difficulty')
        t.locator('#panel button').nth(1).click()
        assert js("state.band===1 && state.album==='today' && i===listeningQueue()[1]")
        t.click('#today')
        wait("albums[albumFor(i)][4]===0 && current===0")
        js("timer(0);window.v16=catalog.findIndex(c=>c[1]==='v16-0a-01');select(v16,true,false,0,albumFor(v16))")
        wait("i===v16 && current===0 && said")
        js("""window.spanStart=lessons[i].slice(1).findIndex((row,n)=>{
            const parts=row[0].split(':');
            return Number(parts[5])===0 && makeReadingSpan(lessons[i],timeline(),n,0,parts).end>n+1
        });seekLine(spanStart)""")
        assert js("spanStart>=0 && readingSpan.end>spanStart+1")
        assert js("said.text.startsWith(el('en').textContent+' ')")
        js("window.oldUtterance=said;said.onboundary({charIndex:readingSpan.offsets[1]})")
        assert js("current===spanStart+1 && storyPosition(i)===current")
        js("said.onboundary({charIndex:0});said.onboundary({charIndex:99999});said.onstart()")
        assert js("current===spanStart+1 && readingSpan.boundary===timeline()[current]")
        js("pauseLesson();oldUtterance.onend()")
        assert js("current===spanStart+1 && lessonPaused() && !said")
        cue=js("current")
        t.reload()
        wait("catalog[i][1]==='v16-0a-01'")
        wait(f"current==={cue} && said && said.text.startsWith(el('en').textContent)")
        js("window.roleTurn=lessons[i].findIndex(row=>typeof row!='string' && /:2$/.test(row[0]))-1;seekLine(roleTurn)")
        assert js("current===roleTurn && said.voice.name==='David' && said.text.startsWith(el('en').textContent)")
        js("voiceList=[{lang:'en-US',localService:true,name:'Samantha'}];seekLine(roleTurn)")
        assert js("said.voice.name==='Samantha' && said.pitch===.94")
        js("timer(0);window.firstBook=volumeAlbum(storyChains[0][0]);window.finalChapter=albums[firstBook][1].slice(-1)[0];select(finalChapter,true,false,0,firstBook)")
        wait("i===finalChapter && current===0 && said")
        js("timer(-2);seekLine(timeline().length-2);said.onend()")
        assert js("i===finalChapter && lessonPaused() && finished")
        js("start();seekLine(timeline().length-2);said.onend()")
        wait("i===storyChains[0][1] && state.album===nextVolume[firstBook] && current===0 && said")
        if edition=='hybrid':
            js("voiceList=[];select(634,true,false,0,27)")
            wait("i===634 && !reading && a.currentTime>0")
            assert js("listeningQueue().join()=='633,634'")
            js("a.currentTime=a.duration-.35")
            wait("i===633 && !reading && a.currentTime>0")
        js("voiceList=[{lang:'en-US',localService:true,name:'Samantha'}];window.dot=catalog.findIndex(c=>c[1]==='v21-0zz-01');select(dot,true,false,0,albumFor(dot))")
        wait("i===dot && current===0 && said")
        assert js("readingSpan.end===1 && said.rate===.58 && said.text.indexOf('Dot is a little dog.')===0")
        js("seekLine(lessons[i].findIndex(r=>r[0].includes(':cover:'))-1)")
        assert js("readingSpan.end===5 && said.text.startsWith('Dot goes under') && el('cn').innerText.includes('耳朵')")
        # Isolate engine tests from the player and mimic a late OS voice list.
        js("""pauseLesson();speech.stop();window.said=null;voiceList=[];
            window.testEvents={end:()=>{},error:e=>{throw Error(e)}};
            window.installed=['Samantha','David','Ava Enhanced','Tom Enhanced','Zira Enhanced','Nathan Enhanced'].map(
              name=>({name,lang:'en-US',localService:true}));
            installed.push({name:'Cloud Premium',lang:'en-US',localService:false},
                           {name:'Alex Premium',lang:'en-GB',localService:true});
            speech.speak('Cancelled.',1,1,testEvents,true);speech.stop();
            voiceList=installed;publishVoices()""")
        assert js("!said")
        js("""voiceList=[];speech.speak('Ready?',1,1,testEvents,true);
            voiceList=installed;publishVoices()""")
        assert js("said.voice.name==='Ava Enhanced' && said.rate===.96")
        js("voiceList.reverse();speech.speak('Go!',2,1,testEvents,true)")
        assert js("said.voice.name==='Nathan Enhanced' && said.rate===1.03")
        js("speech.stop()")
        assert js("""()=>{
          const cue='lab:room:dog:shoe:side:0', parts=cue.split(':');
          const rows=['Story',[cue,'Look.','A'],[cue,'Did you see','A'],
            [cue,'the little dog?”','A'],[cue,'I did.','A'],[cue,'It ran.','B']];
          const span=n=>makeReadingSpan(rows,[0,2,11,18,19,20],n,0,parts);
          return span(0).end===1 && span(1).text==='Did you see the little dog?”'
            && span(1).offsets[1]===12 && span(3).end===4
        }""")
        js("timer(0);pickAlbum(30)")
        wait("i===642 && current===0 && window.said")
        assert js("readingSpan.end>1 && el('cn').textContent===lessons[i][1][2]")
        js("said.onboundary({charIndex:readingSpan.offsets[1]})")
        assert js("current===1 && el('cn').textContent===lessons[i][2][2]")
        assert js("readingSpan.end<=sections[i][1][0]")
        assert not errors,errors
        print(edition,'OK')
        t.close()
        archive.close()
    browser.close()
