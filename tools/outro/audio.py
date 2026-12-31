import numpy as np,subprocess,json,wave
sr=48000
src=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','pip.mp3','-f','s16le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
L=json.load(open('texts.json'))
S=[[(0,.93),(1.92,2.83)],[(3.83,7.6)],[(8.59,9.3),(10.3,11.38)],[(12.38,18.87)],[(19.86,20.9)],[(21.88,23.24)],[(24.23,25.53),(26.54,29.04)],[(30.04,30.69),(31.7,34.54)],[(35.54,36.25),(37.23,38.56)],[(39.52,40.22),(41.21,42.17),(43.15,44.52)],[(45.5,46.23),(47.23,49.36)],[(50.35,51.17),(52.16,53.89)],[(54.88,58.89)],[(59.89,64.22)],[(65.24,66.77),(67.76,69.04)]]
before={0:.6,1:.5,2:.9,3:1.9,4:.7,5:.6,6:3.6,12:1.5,13:1.7,14:.8}
t=0;o=[];buf=np.zeros(sr*100,np.float32);w0=0
for i,s in enumerate(S):
    t+=before.get(i,.75);a=t
    for j,(x,y) in enumerate(s):
        if j:t+=.4
        q=src[int((x-.05 if x>.05 else 0)*sr):int((y+.1)*sr)].copy();f=int(.03*sr);q[:200]*=np.linspace(0,1,200);q[-f:]*=np.linspace(1,0,f)
        if i==3:w0=t-(x-.05)
        k=int(t*sr);buf[k:k+len(q)]+=q;t+=len(q)/sr
    o.append([round(a,3),round(t-.08,3),L[i]])
END=t+2.4;buf=buf[:int(END*sr)];buf*=.8/np.abs(buf).max()
e=[float(np.sqrt((buf[k*1600:(k+1)*1600]**2).mean())) for k in range(int(END*30))];m=max(e)
env=[round(min(1,(x/m)**.6*1.25) if x/m>.05 else 0,3) for x in e]
W=json.load(open('w.json'));words=[round(w0+x,3) for x in W]
d={'lines':o,'words':words,'env':env,'tIn':o[2][1]+.1,'tOut':o[6][0]-1.2,'tGrow':o[12][0]-1.0,'tEnd':o[13][0]-1.05,'end':END}
json.dump(d,open('data.json','w'))
# soft effects only: whooshes, paper, small pops. No notes, no music.
R=np.random.default_rng(3);fx=np.zeros_like(buf)
def add(t,x,g):
    k=int(t*sr);x=x[:max(0,len(fx)-k)];fx[k:k+len(x)]+=x*g
def noise(n,lo,hi,shape):
    X=np.fft.rfft(R.normal(size=n));f=np.fft.rfftfreq(n,1/sr);X*=np.exp(-((np.log(f+1)-np.log((lo*hi)**.5))/(np.log(hi/lo)/2))**2);x=np.fft.irfft(X,n);return x/np.abs(x).max()*shape
def whoosh(t,d=1.0,g=.16):
    n=int(d*sr);p=np.linspace(0,1,n);add(t,noise(n,250,1200,np.sin(np.pi*p)**2*(1-p))+noise(n,900,5000,np.sin(np.pi*p)**2*p),g)
def paper(t,g=.1):
    n=int(.5*sr);p=np.linspace(0,1,n);add(t,noise(n,1800,9000,np.exp(-4*p)*(.5+.5*np.abs(np.sin(p*37)))),g)
def pop(t,g=.13):
    n=int(.09*sr);p=np.arange(n)/sr;add(t,np.sin(2*np.pi*(260*p+1500*p*p))*np.exp(-p*45)*np.minimum(1,p*800),g)
T=o;pop(.1);pop(.72);paper(T[1][0]+1.5);paper(T[1][0]+2);whoosh(d['tIn'],1.15,.24)
for x in words+[T[4][0],T[5][0],T[5][1]+.5]:
    n=int(.35*sr);p=np.linspace(0,1,n);add(x,noise(n,2500,7000,np.sin(np.pi*p)),.03)
for x in('tOut','tGrow','tEnd'):whoosh(d[x],1.1,.2)
for i in range(5):
    pop(d['tOut']+.85+i*.12,.06);pop(T[7+i][0]-.1);whoosh(T[7+i][0]+.95,.5,.08);pop(T[7+i][1]+.05,.09);pop(T[12][0]-.55+i*.28+.75,.08)
for i in range(6):pop(T[12][0]+3+i*.16,.07)
for i in range(4):pop(T[13][0]+1.6+i*.2,.07)
pop(T[14][0]+.2,.1)
mix=buf+fx;mix=np.clip(mix,-.98,.98);w=wave.open('voice.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix*32767).astype(np.int16).tobytes())
print([(i,x[0],x[1]) for i,x in enumerate(o)],{k:round(d[k],2) for k in('tIn','tOut','tGrow','tEnd','end')},words)
