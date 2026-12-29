import json,re,subprocess,numpy as np,difflib,sys
from faster_whisper import WhisperModel
from tts import EX
from parse import load
strip=lambda s:re.sub('[^\u0621-\u064a]','',re.sub('[\u064b-\u0652]','',s)).translate(str.maketrans('أإآىة','ااايه'))
m=WhisperModel('small',compute_type='int8',cpu_threads=4)
part=int(sys.argv[1]);L=(EX+load()[1])[part::2]
for k,t in L:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'raw/{k}.mp3','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    s,_=m.transcribe(a,language='ar',beam_size=2);h=''.join(x.text for x in s);r=difflib.SequenceMatcher(None,strip(t),strip(h)).ratio()
    print(f'{r:.2f}\t{k}\t{h.strip()}',flush=True)
