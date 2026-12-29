# cut_lines.py boxes.json box_dir raw_dir   boxes.json = [[box, voice, [[key, text], ...]], ...]
import json,re,os,subprocess,sys,numpy as np
SR=44100
def weight(s):
    w=1.6
    for c in s:
        if '\u064b'<=c<='\u0652': w+=.1 if c in '\u0651\u0652' else .55
        elif c in ',،': w+=3.2
        elif c==' ': w+=.6
        elif c.isalnum(): w+=1
    return w
def sents(t): return [x for x in re.split(r'(?<=[.!?؟])\s+',t.strip()) if x]
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
def gaps(a,th=.012,mn=.12):
    m=len(a)//441;q=np.abs(a[:m*441]).reshape(m,441).max(1)<th;o=[];i=0
    while i<m:
        j=i
        while j<m and q[j]: j+=1
        if (j-i)*.01>=mn: o.append((i*.01,j*.01))
        i=max(j,i+1)
    return o
def align(a,texts):
    G=gaps(a);st,en=0,len(a)/SR
    if G and G[0][0]<.05: st=G.pop(0)[1]
    if G and G[-1][1]>en-.06: en=G.pop()[0]
    S=[(i,s) for i,t in enumerate(texts) for s in sents(t)];n=len(S);W=[weight(s) for _,s in S]
    rate=(en-st-.38*(n-1))/sum(W);P=[(st,st)]+G+[(en,en)];M=len(P)
    D=np.full((n+1,M),1e9);B=np.zeros((n+1,M),int);D[0][0]=0
    for i in range(1,n+1):
        ex=W[i-1]*rate
        for j in range(i,M):
            if (i==n)!=(j==M-1): continue
            gp=0 if i==n else max(0,.36-(P[j][1]-P[j][0]))*4
            for p in range(i-1,j):
                if D[i-1][p]<1e9:
                    c=D[i-1][p]+np.log(max(P[j][0]-P[p][1],.05)/ex)**2*min(3,ex)*2+gp
                    if c<D[i][j]: D[i][j]=c;B[i][j]=p
    if D[n][M-1]>=1e9: return None
    j=M-1;C=[]
    for i in range(n,0,-1): C.append((B[i][j],j));j=B[i][j]
    C=C[::-1];out=[]
    for x in range(len(texts)):
        I=[i for i,(s,_) in enumerate(S) if s==x]
        worst=max(abs(np.log((P[C[i][1]][0]-P[C[i][0]][1])/(W[i]*rate))) for i in I)
        out.append((P[C[I[0]][0]][1],P[C[I[-1]][1]][0],round(float(worst),2)))
    return out
if __name__=='__main__':
    boxes,raw,dst=json.load(open(sys.argv[1])),sys.argv[2],sys.argv[3];os.makedirs(dst,exist_ok=True)
    for box,voice,lines in boxes:
        a=load(f'{raw}/{box}.mp3');r=align(a,[t for _,t in lines])
        if not r: print('REDO',box,'- fewer pauses than sentences');continue
        for (k,t),(s,e,w) in zip(lines,r):
            c=a[max(0,int((s-.05)*SR)):int((e+.12)*SR)].copy();f=min(400,len(c)//4);c[:f]*=np.linspace(0,1,f);c[-f:]*=np.linspace(1,0,f)
            subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','56k',f'{dst}/{k}.mp3'],input=c.astype(np.float32).tobytes())
            print('CHECK' if w>.6 else 'ok',box,k,f'{e-s:.2f}s',w)
