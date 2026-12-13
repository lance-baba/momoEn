"""Smoke test a genuinely hidden Chromium tab without automation's forced focus."""
import json, subprocess, tempfile, time, threading
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.request import urlopen
from websockets.sync.client import connect

class Site(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory='dist',**kwargs)
    def log_message(self,*args): pass

server=ThreadingHTTPServer(('127.0.0.1',0),Site)
threading.Thread(target=server.serve_forever,daemon=True).start()
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
    url='http://127.0.0.1:%d/' % server.server_port
    proc=subprocess.Popen(['/usr/bin/chromium','--no-sandbox','--no-first-run','--no-default-browser-check',
        '--headless=new','--disable-background-networking','--autoplay-policy=no-user-gesture-required',
        '--user-data-dir='+profile,'--remote-debugging-port=0',url],stderr=subprocess.DEVNULL)
    try:
        port=Path(profile,'DevToolsActivePort')
        for _ in range(100):
            if port.exists():break
            time.sleep(.1)
        endpoint='http://127.0.0.1:'+port.read_text().splitlines()[0]
        for _ in range(100):
            targets=json.load(urlopen(endpoint+'/json/list'))
            tab=next((t for t in targets if t['url']==url),None)
            if tab:break
            time.sleep(.1)
        with connect(tab['webSocketDebuggerUrl']) as ws:
            def send(method,**params):
                ws.send(json.dumps(dict(method=method,id=1,params=params)))
                while True:
                    msg=json.loads(ws.recv(timeout=6))
                    if msg.get('id')==1:return msg['result']
            def js(code):
                return send('Runtime.evaluate',expression=code,returnByValue=True)['result'].get('value')
            def wait(expr):
                for _ in range(70):
                    if js(expr):return
                    time.sleep(.1)
                raise AssertionError([expr,js('[i,document.visibilityState,a.paused,a.currentTime,frameTimer]')])
            wait('window.a && a.currentTime>0 && i==3')
            js('a.playbackRate=5')
            target=send('Target.createTarget',url='about:blank',newWindow=False)
            send('Target.activateTarget',targetId=target['targetId'])
            wait('document.hidden && !frameTimer')
            wait('i==32 && document.hidden && !a.paused && a.currentTime>0')
            js('a.playbackRate=6')
            wait('i==34 && document.hidden && !a.paused && a.currentTime>0')
            js('timer(-2);a.playbackRate=6')
            wait('i==34 && document.hidden && a.paused && finished')
            js('start()')
            print('Hidden tab advanced twice, stopped at episode end, animation suspended')
            send('Page.bringToFront')
            wait('!document.hidden && frameTimer && current>=0')
            print('Foreground animation resumed')
    finally:
        proc.terminate()
        proc.wait(timeout=6)
        server.shutdown()
