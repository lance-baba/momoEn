"""Bake the shared Three.js props on a build machine, without requiring WebGL on clients."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from base64 import b64decode
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page=b.new_page()
    page.set_content('<div id="art"></div>')
    for script in ['tools/three.min.js','tools/models.js']:
        page.add_script_tag(path=script)
    for i,name in enumerate('bunny heart moon cat apple umbrella pencils books dog mountain coffee train'.split()):
        data=page.evaluate("(id)=>{drawLesson(id);return document.querySelector('canvas').toDataURL()}",i)
        Path('dist/assets/'+name+'.png').write_bytes(b64decode(data.split(',')[1]))
    b.close()
