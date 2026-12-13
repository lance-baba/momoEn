"""Run from repository root. Playwright uses in-memory local routes; no external service."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import mimetypes
files=Path('dist').resolve()
errors=[]
def serve(route):
    path=(files/urlparse(route.request.url).path.lstrip('/')).resolve()
    if path==files:path=files/'index.html'
    if files not in path.parents or not path.is_file():
        errors.append(str(path));route.abort();return
    data=path.read_bytes()
    hdr={'Accept-Ranges':'bytes','Content-Type':mimetypes.guess_type(path)[0] or 'application/octet-stream'}
    start=route.request.headers.get('range')
    if start:
        offset=int(start.split('=')[1].split('-')[0])
        hdr['Content-Range']=f'bytes {offset}-{len(data)-1}/{len(data)}'
        route.fulfill(status=206,body=data[offset:],headers=hdr)
    else:route.fulfill(body=data,headers=hdr)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    def page(w,ua):
        t=b.new_page(user_agent=ua,viewport={'width':w,'height':750})
        t.route('**/*',serve)
        t.on('pageerror',lambda err:errors.append(str(err)))
        t.goto('http://localhost:3000/')
        return t
    t=page(1280,'Chromium')
    t.wait_for_timeout(500)
    print(t.evaluate('[catalog.length,groups.map(function(g){return g.length}),i,storyRate]'))
    t.screenshot(path='/tmp/momo-main.png',full_page=True)
    t.click('#courses button:nth-child(4)')
    t.wait_for_function('i==groups[0][3] && current==0 && !a.paused',timeout=5000)
    t.click('#play');t.click('#forward')
    t.wait_for_function('current==1')
    t.wait_for_timeout(400)
    t.screenshot(path='/tmp/momo-extra.png',full_page=True)
    t.reload();t.wait_for_timeout(500)
    if t.evaluate('a.paused'):t.click('#play')
    t.wait_for_function('i==groups[0][3]&&current==1',timeout=5000)
    t.click('#play')
    assert t.locator('#accent').count()==0
    t.evaluate("state.accent=3;save()")
    t.reload();t.wait_for_function("current>=0")
    assert t.evaluate("state.accent==null && a.src.includes('/us/')")
    if t.evaluate('a.paused'):t.click('#play')
    t.click('#practice')
    t.wait_for_function("!preview.paused && preview.currentTime>=tasks[i][2][1]")
    assert t.evaluate("a.paused")
    before=t.evaluate('a.currentTime')
    t.locator('#panel button').nth(1).click()
    t.wait_for_function("!preview.paused && preview.currentTime>=tasks[i][3][1] && preview.src.endsWith(sourceFor(tasks[i][3][0]))")
    t.wait_for_function("preview.paused",timeout=12000)
    assert t.evaluate("Math.abs(preview.currentTime-tasks[i][3][2])<.25")
    t.locator('#panel button').nth(2).click()
    assert t.evaluate("panel.innerText.includes(tasks[i][1])&&a.currentTime=="+str(before))
    t.keyboard.press('Escape')
    t.wait_for_function("!a.paused && preview.paused && panel.hidden")
    t.click('#play')
    t.click('#later');assert t.evaluate('page==1')
    t.click('#earlier');assert t.evaluate('page==0')
    t.click('#timer');t.locator('#panel button').nth(2).click()
    assert t.evaluate('goal==30')
    t.evaluate('remaining=.15');t.wait_for_function('finished&&a.paused',timeout=6500)
    t.click('#timer');t.locator('#panel button').first.click()
    assert t.evaluate('rounds==groups[0].length')
    t.wait_for_function('Number.isFinite(a.duration)&&!a.paused')
    t.evaluate('a.currentTime=a.duration-.4')
    t.wait_for_function('i==groups[0][4] && !a.paused && rounds==groups[0].length-1',timeout=5500)
    t.click('#play')
    for k in [1,2,3]:
        t.locator('nav button').nth(k).click()
        t.click('#courses button:nth-child(4)')
        t.wait_for_function('current>=0&&i>=12&&a.currentTime>.25',timeout=6000)
        print(t.evaluate('[i,group(i),el("en").innerText]'))
        t.click('#play')
    for w in [320,375,768,1280]:
        t.set_viewport_size({'width':w,'height':750})
        t.evaluate('scrollTo(0,0)')
        if w==375:t.screenshot(path='/tmp/momo-mobile.png',full_page=True)
        assert t.evaluate('document.body.scrollWidth<=innerWidth')
    assert t.evaluate('queue(i).length>100')
    t.click('#easy');t.wait_for_function('group(i)==3&&current>=0')
    t.click('#caption');assert t.evaluate('state.subtitle===1')
    t.click('#caption');assert t.evaluate('state.subtitle===2')
    t.click('#caption');assert t.evaluate('state.subtitle===0')
    t.set_viewport_size({'width':1280,'height':760})
    t.click('#path button:nth-child(2)')
    assert t.evaluate('level(i)==1')
    t.click('#test')
    t.wait_for_function('document.getElementById("sample").currentTime>.1')
    t.screenshot(path='/tmp/check-screen.png')
    for index in range(3):
        assert t.evaluate('a.paused')
        t.evaluate('''()=>{let correct=questions[30+'''+str(index)+'''][1][0];
          Array.from(el('options').children).find(b=>b.textContent==correct).click()}''')
        t.click('#accept')
    assert t.evaluate('state.checks[10]==3')
    t.click('#accept')
    assert t.evaluate('group(i)==3&&level(i)==2')
    t.click('#test');t.keyboard.press('Escape')
    t.wait_for_function('!a.paused && document.getElementById("quiz").hidden')
    t.click('#play')
    assert t.evaluate('''()=>groups.every(q=>q.every((k,j)=>{
      i=k;state.level=difficulty(k);
      return (!j||position(recommend(0))<j)&&(j==q.length-1||position(recommend(1))>j)
    }))''')
    old=page(1280,'Android 6.0')
    assert old.evaluate('storyRate==6')
    for w,h in [(640,360),(960,540),(1024,768),(1920,1080),(1280,720)]:
        old.set_viewport_size({'width':w,'height':h})
        old.wait_for_timeout(180)
        assert old.evaluate('''()=>{
          const r=el("stage").getBoundingClientRect();
          return r.width*r.height>=innerWidth*innerHeight*.5 &&
            Math.max(el("stage").width,el("stage").height)<=420 &&
            el('browse').getBoundingClientRect().bottom<innerHeight &&
            document.body.scrollWidth<=innerWidth
        }'''),(w,h)
    old.screenshot(path='/tmp/tv-home.png')
    def press(key,expected):
        old.keyboard.press(key)
        assert old.evaluate('document.activeElement.id')==expected, key
    press('ArrowLeft','prev')
    press('ArrowRight','play')
    old.keyboard.press('ArrowDown')
    press('ArrowDown','browse')
    old.keyboard.press('Enter')
    assert old.evaluate("el('courses').contains(document.activeElement)")
    old.evaluate('step(1,true);a.pause()')
    assert old.evaluate("el('courses').contains(document.activeElement)")
    press('Escape','play')
    old.evaluate("el('mode').click()")
    old.keyboard.press('ArrowRight')
    assert old.evaluate("panel.contains(document.activeElement)")
    press('Escape','mode')
    press('Escape','play')
    old.evaluate("select(0,false)")
    old.keyboard.press('Enter');old.wait_for_function('a.currentTime>.5')
    old.click('#visual');assert old.evaluate('!frameTimer&&!a.paused')
    old.wait_for_function('current==1',timeout=4000)
    old.click('#daily')
    old.wait_for_function('i>=102 && current>=0 && !a.paused')
    old.click('#play')
    old.evaluate('''()=>{state.words={};rateWord(i,false);state.words[wordKey(i)].due--;save();showDue()}''')
    assert old.evaluate("el('practice').textContent=='复习 1'")
    old.click('#practice')
    old.locator('#panel button').nth(2).click()
    old.click('#knew')
    assert old.evaluate("dueWords(group(i)).length==0&&state.words[wordKey(i)].due-studyDay()==3")
    old.keyboard.press('Escape')
    old.reload();old.wait_for_function('current>=0')
    assert old.evaluate("state.words[wordKey(i)].due-studyDay()==3")
    for k in [102,202,322,430,103,203,323,431]:
        old.evaluate(f'select({k},true)')
        old.wait_for_function("current>=0&&!a.paused&&a.currentTime>.15")
        assert old.evaluate('cache.length<=4')
    print('Errors',errors)
    assert not errors
    b.close()
