import sys,json,subprocess
from playwright.sync_api import sync_playwright
mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files','--force-color-profile=srgb']);g=b.new_page(viewport={'width':1920,'height':1080});g.on('console',lambda m:print('C',m.text));g.on('pageerror',lambda e:print('ERR',e))
    g.goto('file:///home/claude/v/page.html');sc=g.evaluate('d=>setup(d)',json.load(open('data.json')));T=json.load(open('data.json'))['T']
    if mode=='stills':
        ts=[float(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else [s[2]-.6 for s in sc]
        from PIL import Image;import io
        c=4;S=Image.new('RGB',(480*c,270*((len(ts)+c-1)//c)))
        for i,t in enumerate(ts):
            g.evaluate('t=>render(t)',min(t,T));im=Image.open(io.BytesIO(g.screenshot(type='png')));im.save(f'st{i}.png') if len(ts)<3 else None;S.paste(im.convert('RGB').resize((480,270),Image.LANCZOS),(480*(i%c),270*(i//c)))
        S.save('stills.jpg',quality=92)
    else:
        a,z,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','25','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
        for k in range(a,z): g.evaluate('t=>render(t)',k/25);f.stdin.write(g.screenshot(type='jpeg',quality=93))
        f.stdin.close();f.wait()
    b.close()
