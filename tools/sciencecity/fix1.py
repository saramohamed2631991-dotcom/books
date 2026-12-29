import json
from cut_lines import *
from faster_whisper import WhisperModel
m=WhisperModel('small',compute_type='int8',cpu_threads=8)
def hear(a,w=False):
    from scipy.signal import resample_poly
    x=resample_poly(a,160,441).astype(np.float32);x=np.concatenate([np.zeros(4800,np.float32),x,np.zeros(4800,np.float32)])
    s,_=m.transcribe(x,language='ar',beam_size=5,condition_on_previous_text=False,word_timestamps=w,temperature=0,compression_ratio_threshold=2.0)
    return [(round(q.start-.3,2),round(q.end-.3,2),q.word) for y in s for q in y.words] if w else ''.join(y.text for y in s)
if __name__=='__main__':
    B=json.load(open('boxes.json'))
    for box,v,ls in B:
        ks=[k for k,_ in ls]
        if 'p0103' in ks:
            a=load(f'boxes/{box}.mp3');r=align(a,[t for _,t in ls]);i=ks.index('p0103')
            for j in range(i,i+4):print(ks[j],r[j])
            s,e=r[i][0],r[i+3][0];print('gaps',[(round(x,2),round(y,2)) for x,y in gaps(a) if s<x<e])
            print([(round(x+s,2),round(y+s,2),w) for x,y,w in hear(a[int(s*SR):int(e*SR)],True)])
    for k in('p0312','p1202','p0601','p0000','q12000','q12001','q05100','q03011','ok2','q05131','q06131','q10020','q01120'):
        a=load(f'raw/{k}.mp3');print(k,round(len(a)/SR,1),hear(a))
