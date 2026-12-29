import json
from cut_lines import *
B=json.load(open('boxes.json'));chg=[]
import shutil,os
for box,v,ls in B:
    a=load(f'boxes/{box}.mp3');S=[(i,s) for i,(k,t) in enumerate(ls) for s in sents(t)]
    G=[g for g in gaps(a) if g[0]>.05 and g[1]<len(a)/SR-.06];big=[g for g in G if g[1]-g[0]>=.62]
    old=align(a,[t for _,t in ls]);gs=gaps(a);st=gs[0][1] if gs and gs[0][0]<.05 else 0;en=gs[-1][0] if gs and gs[-1][1]>len(a)/SR-.06 else len(a)/SR
    print(box,'sentences',len(S),'big gaps+1',len(big)+1,end=' ')
    if len(big)+1!=len(S):print('MISMATCH',sorted(round(g[1]-g[0],2) for g in G)[-len(S)-3:][:8]);continue
    P=[(0,st)]+big+[(en,0)];j=0;n=0
    for i,(k,t) in enumerate(ls):
        c=sum(1 for x,_ in S if x==i);s,e=P[j][1],P[j+c][0];j+=c
        if abs(s-old[i][0])>.03 or abs(e-old[i][1])>.03:
            n+=1;chg.append(k);x=a[max(0,int((s-.05)*SR)):int((e+.12)*SR)].copy();x[:400]*=np.linspace(0,1,400);x[-400:]*=np.linspace(1,0,400)
            subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','56k',f'raw/{k}.mp3'],input=x.astype(np.float32).tobytes())
    print('recut',n)
print(chg);json.dump(chg,open('chg.json','w'))
