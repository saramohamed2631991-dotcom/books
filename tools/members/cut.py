import json,re,subprocess,numpy as np,soundfile as sf
L=["Hi friends! It's me, Pip!","Do you know what you get when you become a member of our website? Come and see!","You pay twenty-five dollars, one time only, and the whole website opens for you.","First, the Quran. Fatima and the Quran Stars has a game for every one of the thirty parts of the Quran.","You listen, you play, you recite, and you light up the stars.","Then come nine picture books that explain the chapters of the Quran, with drawings and simple words.","The full recitation program has seven levels, from the very first lesson to reciting whole chapters.","And in Quran Word Heroes, you read real words from the Quran and win a certificate.","Do you want to learn Arabic? My Arabic Journey takes you from beginner to advanced, in five levels.","Do you want to speak Arabic? The listening and speaking program has six levels, full of real conversations.","Fatima's Grammar World has thirty-six lessons, with games and certificates.","There is a reading book that grows with you, and a listen and write game for spelling.","Older learners can study the Arabic of the Quran, in three levels.","Next, Islamic studies. There are five levels, for ages five to seventeen.","And Islamic Worlds with Adam has fifteen worlds, and two hundred and twenty-five questions!","Do you love books? The library has more than one hundred and thirty books to download and print.","There are stories to read online, and surprise books with locks, letters and a secret diary.","And there are worksheets for reading, for Arabic words, and for Islamic knowledge.","Now, let's play! Letter Heroes, Word Heroes, conversation games, recitation games and puzzles.","And this one is my favorite. Pip and Adam's World! Ten cartoon series, with videos and games.","My Star Notebook keeps all your stars. Finish an activity, answer the questions, and win your certificate.","Are you a teacher? You can use everything in your own lessons.","And when we add new books and new games, you get them too. You never pay again.","So, how do you become a member? It is easy!","Step one. Sign up on the website with your email.","Step two. Send Teacher Sara a message on WhatsApp, to pay and to open your membership.","One payment. Twenty-five dollars. And the whole website is yours!","Visit www dot Arabic School For Kids dot com.","See you inside!"]
a,sr=sf.read('pip.wav');o=subprocess.run('ffmpeg -i pip.wav -af silencedetect=n=-38dB:d=0.7 -f null -',shell=True,capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.-]+)',o)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
print(st[:3],en[:3])
seg=[];p=0.0
for s,e in zip(st,en+[len(a)/sr]):
    if s-p>.15: seg.append((p,s))
    p=e
if len(a)/sr-p>.3: seg.append((p,len(a)/sr))
S=[(i,x) for i,l in enumerate(L) for x in re.split(r'(?<=[.!?])\s+',l)]
print(len(seg),len(S))
from faster_whisper import WhisperModel
m=WhisperModel('small.en',compute_type='int8');import librosa
b=librosa.resample(a.astype(np.float32),orig_sr=sr,target_sr=16000)
out=[]
for k,(p,q) in enumerate(seg):
    c=np.concatenate([np.zeros(8000,np.float32),b[int(p*16000):int(q*16000)],np.zeros(8000,np.float32)])
    r,_=m.transcribe(c,language='en',word_timestamps=True);r=list(r);t=' '.join(x.text.strip() for x in r)
    w=[(x.start-.5,x.word.strip()) for y in r for x in y.words]
    out.append((p,q,S[k][0] if k<len(S) else -1,S[k][1] if k<len(S) else '',w));print(f'{p:.2f}-{q:.2f} [{S[k] if k<len(S) else None}] => {t}')
json.dump(out,open('seg.json','w'))
