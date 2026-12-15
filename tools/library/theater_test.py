"""Verify real Three.js and the Canvas fallback via in-memory local routes."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=[
        '--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    def page(ua):
        t=b.new_page(user_agent=ua,viewport={'width':480,'height':320})
        t.on('pageerror',lambda e: errors.append(str(e)))
        t.on('console',lambda m: errors.append(m.text) if '3D scene unavailable' in m.text else None)
        t.route('**/*',lambda r:r.fulfill(path=str(Path('dist')/(urlsplit(r.request.url).path[1:] or 'index.html'))))
        # Exercise matrices on every cue and rasterize one frame per story.
        three=Path('dist/theater/three.min.js').read_text()
        t.route('**/three.min.js',lambda r:r.fulfill(content_type='application/javascript',body=three+"""
;window.checked=0;window.rendered=new Set();
const RealRenderer=THREE.WebGLRenderer;
THREE.WebGLRenderer=function(options){
    const renderer=new RealRenderer(options),draw=renderer.render.bind(renderer);
    renderer.render=function(scene,camera){
        if(window.raster){window.rendered.add(i);return draw(scene,camera)}
        scene.updateMatrixWorld(true);
        scene.traverseVisible(o=>{
            if(!o.matrixWorld.elements.every(Number.isFinite))
                throw Error('bad transform '+i+' '+window.beat)
        });
        window.checked++
    };
    return renderer
};
"""))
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
    seen=set()
    for album,ids in t.evaluate('films.concat(animationAlbums).map(a=>[a,albums[a][1]])'):
        for lesson in ids:
            if lesson in seen: continue
            seen.add(lesson)
            t.evaluate('([k,a])=>select(k,false,false,0,a)',[lesson,album])
            t.wait_for_function('lessons[i] && !el("theater").hidden && current>=0')
            count+=t.evaluate("""()=>{
                const start=cut()?cut()[0]:0;
                const lines=lessons[i].slice(start+1,start+timeline().length);
                for(let j=0;j<lines.length;j++){
                    window.beat=j;
                    window.raster=j===Math.floor(lines.length/2);
                    storyFrame(i,lines[j][0],.6,j);
                    window.raster=false;
                    storyFrame(i,lines[j][0],.97,j);
                    storyFrame(i,lines[j][0],.03,j);
                    if(el('theater').hidden)throw Error('unexpected fallback '+i+' '+j);
                }
                for(let j=lines.length-1;j>=0;j--){
                    storyFrame(i,lines[j][0],.4,j)
                }
                if(el('theater').hidden)throw Error('unexpected fallback '+i);
                return lines.length
            }""")
    assert len(seen)==100 and count==1422,(seen,count)
    assert t.evaluate("rendered.size") == len(seen)
    assert t.evaluate("checked")>=3*count
    t.set_viewport_size({'width':375,'height':740})
    t.wait_for_timeout(250)
    assert t.evaluate('el("theater").width===el("scene").width')
    t.evaluate('el("visual").click()')
    assert t.evaluate('el("theater").hidden && !frameTimer')
    t.evaluate('el("visual").click();el("theater").dispatchEvent(new Event("webglcontextlost"))')
    assert t.evaluate('el("theater").hidden && !state.off')
    assert not errors,errors
    print('1422 cues, 100 stories, 21 albums, resize, audio-only, legacy TV and lost-context fallback OK')
    b.close()
