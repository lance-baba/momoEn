"""Verify real Three.js and the Canvas fallback via in-memory local routes."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=[
        '--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    def page(ua):
        t=b.new_page(user_agent=ua,viewport={'width':960,'height':600})
        t.on('pageerror',lambda e: errors.append(str(e)))
        t.on('console',lambda m: errors.append(m.text) if '3D scene unavailable' in m.text else None)
        t.route('**/*',lambda r:r.fulfill(path=str(Path('dist')/(urlsplit(r.request.url).path[1:] or 'index.html'))))
        t.goto('http://localhost:3000/#kitten')
        t.evaluate('pauseLesson()')
        return t
    errors=[]
    t=page('Android 6.0')
    assert t.evaluate('!window.THREE && i===3 && storyRate===6')
    t.close()
    t=page('Chromium')
    t.wait_for_function('window.THREE && document.querySelector("#theater:not([hidden])")')
    count=0
    for g in range(4):
        for n in range(3):
            t.evaluate('([g,n])=>select(albums[films[g]][1][n],false,false,0,films[g])',[g,n])
            t.wait_for_function('lessons[i] && !el("theater").hidden && current>=0')
            count+=t.evaluate("""()=>{
                const lines=lessons[i].slice(1);
                for(let j=0;j<lines.length;j++){
                    for(let x of [.03,.6,.97])storyFrame(i,lines[j][0],x,j)
                }
                if(el('theater').hidden)throw Error('unexpected fallback '+i);
                return lines.length
            }""")
    assert count==120,count
    t.set_viewport_size({'width':375,'height':740})
    t.wait_for_timeout(250)
    assert t.evaluate('el("theater").width===el("scene").width')
    t.evaluate('el("visual").click()')
    assert t.evaluate('el("theater").hidden && !frameTimer')
    t.evaluate('el("visual").click();el("theater").dispatchEvent(new Event("webglcontextlost"))')
    assert t.evaluate('el("theater").hidden && !state.off')
    assert not errors,errors
    print('120 cues, 12 stories, 4 albums, resize, audio-only, legacy TV and lost-context fallback OK')
    b.close()
