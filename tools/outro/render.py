import sys,json,base64,subprocess
from playwright.sync_api import sync_playwright
m=sys.argv[1];d=json.load(open('data.json'));n=json.load(open('p/note.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file:///home/claude/w/p/page.html')
    pg.evaluate('([d,n])=>setup(d,n)',[d,n])
    if m=='stills':
        for t in sys.argv[2:]: open(f's/{t}.jpg','wb').write(base64.b64decode(pg.evaluate(f'shot({t})')))
        x=sys.argv[2:];subprocess.run(['ffmpeg','-v','error','-y']+sum([['-i',f's/{t}.jpg'] for t in x],[])+['-filter_complex',''.join(f'[{i}]scale=400:-1[a{i}];' for i in range(len(x)))+''.join(f'[a{i}]' for i in range(len(x)))+f'xstack=inputs={len(x)}:layout='+'|'.join(f"{'+'.join(['0']+['w0']*(i%5))}_{'+'.join(['0']+['h0']*(i//5))}" for i in range(len(x)))+':fill=white','check.jpg'],check=True)
    elif m=='cover': open('cover.jpg','wb').write(base64.b64decode(pg.evaluate('cover()')))
    else:
        a,z,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-threads','2',o],stdin=subprocess.PIPE)
        for s in range(a,z,15):
            for x in pg.evaluate(f'batch({s},{min(15,z-s)})'): f.stdin.write(base64.b64decode(x))
        f.stdin.close();f.wait()
    b.close()
