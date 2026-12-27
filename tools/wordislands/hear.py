import json,re,difflib
from faster_whisper import WhisperModel
from content import strip
m=WhisperModel('small',compute_type='int8',cpu_threads=2)
D=json.load(open('data.json'));T={}
import subprocess,numpy as np
def au(k):
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'raw/{k}.mp3','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    return np.concatenate([np.zeros(6000,np.float32),a,np.zeros(8000,np.float32)])
for l in('ar','en'):
    for d in D[l]:
        for t in'ws':
            for x in d[t]:T[x[0]]=(l,x[1])
n=lambda s:re.sub(r'\s+','',re.sub(r'[^\w]','',strip(s).lower())).translate(str.maketrans('أإآىةئؤ','اااايءء'.replace('يءء','هءء')))
for k,(l,a) in T.items():
    seg,_=m.transcribe(au(k),language=l,beam_size=3,condition_on_previous_text=False)
    h=' '.join(s.text for s in seg).strip();r=difflib.SequenceMatcher(None,n(a),n(h)).ratio()
    if r<.8:print(k,round(r,2),a,'|',h,flush=True)
print('END',flush=True)
