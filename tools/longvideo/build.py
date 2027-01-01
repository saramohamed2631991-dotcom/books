#!/usr/bin/env python3
"""Join episodes into one long video + cover. Usage: python3 build.py job.json   (see README.md)"""
import sys, json, subprocess as sp, os, base64, html
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__)); J=json.load(open(sys.argv[1])); O=J["out"]; os.makedirs(O,exist_ok=True); S=J["stories"]
def run(*a): sp.run(["ffmpeg","-v","error","-y",*map(str,a)],check=True)
def dur(f): return float(sp.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
def b(f,m): return f"data:{m};base64,"+base64.b64encode(open(f,"rb").read()).decode()
for i,s in enumerate(S,1):   # picture for the card and cover: pic=[second, centre x, centre y, height] in 1280x720 units
    run("-ss",s["pic"][0],"-i",s["file"],"-frames:v",1,"-vf","scale=1280:720",f"{O}/p{i}.png")
CSS=f"""@font-face{{font-family:L;src:url({b(H+'/fonts/lilita-one-latin-400-normal.woff2','font/woff2')})}}
@font-face{{font-family:C;src:url({b(H+'/fonts/cairo-arabic-800-normal.woff2','font/woff2')})}}
*{{margin:0;box-sizing:border-box}}body{{width:1280px;height:720px;overflow:hidden;position:relative;font-family:L,C;text-align:center}}
.p{{position:absolute;background-repeat:no-repeat;border:9px solid #fff;box-shadow:0 10px 24px #0005}}
.o{{color:#fff;-webkit-text-stroke:16px #2b2350;paint-order:stroke fill;stroke-linejoin:round;text-shadow:0 7px 0 #2b235088}}
.ar{{font-family:C;font-weight:800}}.logo{{position:absolute;height:88px;background:#fffdf6;border-radius:16px;padding:6px 10px}}"""
def pic(i,x,y,w,h,extra=""):
    t,cx,cy,ch=S[i]["pic"]; k=max(h/ch, w/1280); ox=min(0,max(w-1280*k,w/2-cx*k)); oy=min(0,max(h-720*k,h/2-cy*k))
    return f'<div class=p style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;background-origin:border-box;background-image:url({b(f"{O}/p{i+1}.png","image/png")});background-size:{1280*k}px;background-position:{ox}px {oy}px;{extra}"></div>'
LOGO=f'<img class=logo style="left:22px;top:18px" src="{b(H+"/logo.png","image/png")}">'
n=len(S); c1,c2=J["colors"]
# cover: first story big in the middle-right, the others around it
big=J.get("big",0); rest=[i for i in range(n) if i!=big][:3]
cov=f'<body style="background:radial-gradient(circle at 60% 45%,{c1},{c2})">'+pic(big,470,24,780,500,"border-radius:40px;transform:rotate(1.2deg)")
for k,i in enumerate(rest): cov+=pic(i,[30,30,255][k],[150,345,345][k] if k else 130,[410,205,205][k],[200,200,200][k],"border-radius:30px;transform:rotate(%sdeg)"%[-2,-3,2][k])
cov+=f'<div class=o style="position:absolute;left:0;right:0;bottom:82px;font-size:{J.get("coverSize",118)}px;line-height:1;color:#ffe14d">{html.escape(J["cover"])}</div><div class="o ar" dir=rtl style="position:absolute;left:0;right:0;bottom:2px;font-size:56px;line-height:1.5;-webkit-text-stroke-width:12px">{J["coverAr"]}</div>'+LOGO
op=f'<body style="background:radial-gradient({c1},{c2})"><div class=o style="margin-top:44px;font-size:92px;color:#ffe14d">{html.escape(J["cover"])}</div><div class="o ar" dir=rtl style="font-size:52px;line-height:1.5;-webkit-text-stroke-width:12px">{J["coverAr"]}</div>'
w=min(290,1180//n-20); x0=(1280-(n*(w+20)-20))/2
for i in range(n): op+=pic(i,x0+i*(w+20),300,w,300,"border-radius:36px;transform:rotate(%sdeg)"%(-2 if i%2 else 2))
op+=LOGO
def card(i):
    s=S[i]; return f'<body style="background:radial-gradient({c1},{c2})"><div class=o style="margin-top:26px;font-size:50px">Story {i+1} of {n}</div>'+pic(i,440,104,400,400,"border-radius:50%;border-width:14px")+f'<div class=o style="position:absolute;left:0;right:0;top:528px;font-size:70px;line-height:1;color:#ffe14d">{html.escape(s["title"])}</div><div class="o ar" dir=rtl style="position:absolute;left:0;right:0;top:600px;font-size:50px;line-height:1.6;-webkit-text-stroke-width:12px">{s["ar"]}</div>'+LOGO
with sync_playwright() as pw:
    br=pw.chromium.launch(); pg=br.new_page(viewport={"width":1280,"height":720},device_scale_factor=1.5)
    def shot(h,f): pg.set_content(f"<meta charset=utf-8><style>{CSS}</style>"+h); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(300); pg.screenshot(path=f)
    shot(cov,f"{O}/cover-big.png"); shot(op,f"{O}/c0.png")
    for i in range(n): shot(card(i),f"{O}/c{i+1}.png")
    br.close()
run("-i",f"{O}/cover-big.png","-vf","scale=1280:720:flags=lanczos","-q:v",2,f"{O}/{J['name']}-cover.jpg")
if "--stills" in sys.argv: sys.exit()
V=["-c:v","libx264","-preset","veryfast","-crf","26","-pix_fmt","yuv420p","-r","30","-g","60","-video_track_timescale","15360","-c:a","aac","-b:a","160k","-ar","48000","-ac","2"]
parts=[]; chap=[]; T=0
def add(f): global T; parts.append(f); T+=dur(f)
POP="aevalsrc='0.35*sin(2*PI*(420+900*t)*t)*exp(-22*t)':s=48000:d={d}"   # one soft pop, no music
def cardv(i,d): run("-loop",1,"-t",d,"-i",f"{O}/c{i}.png","-f","lavfi","-i",POP.format(d=d),"-vf",f"scale=2880:1620,zoompan=z='1+0.0002*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=1920x1080:fps=30,fade=t=in:d=0.25,fade=t=out:st={d-.25}:d=0.25,setsar=1","-shortest",*V,f"{O}/k{i}.mp4"); add(f"{O}/k{i}.mp4")
cardv(0,3)
for i,s in enumerate(S,1):
    chap.append((0 if i==1 else T,s["title"])); cardv(i,2.6); e=s["end"]; a=s.get("start",0)
    if not ("--keep" in sys.argv and os.path.exists(f"{O}/s{i}.mp4")): run("-ss",a,"-t",e-a,"-i",s["file"],"-vf","scale=1920:1080:flags=lanczos,setsar=1","-af",f"loudnorm=I=-16:TP=-1.5:LRA=11,apad,atrim=0:{e-a}",*V,f"{O}/s{i}.mp4")
    add(f"{O}/s{i}.mp4")
chap.append((T,"A little favor for Pip")); run("-i",H+"/../../outro/Pip-Help-Us-Grow-wide.mp4","-vf","scale=1920:1080,setsar=1","-af","loudnorm=I=-16:TP=-1.5:LRA=11",*V,f"{O}/z.mp4"); add(f"{O}/z.mp4")
# join through decoded audio so sound and picture stay together
open(f"{O}/l.txt","w").write("".join(f"file '{os.path.abspath(p)}'\n" for p in parts))
run("-f","concat","-safe",0,"-i",f"{O}/l.txt","-c:v","copy","-af","aresample=async=1000","-c:a","aac","-b:a","160k","-movflags","+faststart",f"{O}/{J['name']}.mp4")
open(f"{O}/chapters.txt","w").write("".join(f"{int(t)//60}:{int(t)%60:02d} {n}\n" for t,n in chap)); print(open(f"{O}/chapters.txt").read(),"total",dur(f"{O}/{J['name']}.mp4"))
