import re,json
from parse import load
strip=lambda s:re.sub('[\u064b-\u0652\u0670]','',s)
EX=[('hello','أَهْلًا بِكِ يَا فَاطِمَةُ فِي مَدِينَةِ الْعُلُومِ! اتْبَعِي السَّهْمَ الْأَصْفَرَ.'),('ok1','أَحْسَنْتِ يَا فَاطِمَةُ!'),('ok2','مُمْتَازَةٌ!'),('ok3','رَائِعٌ! جَوَابٌ صَحِيحٌ.'),('ok4','مَا شَاءَ رَبُّنَا كَانَ! أَنْتِ عَالِمَةٌ ذَكِيَّةٌ.'),('no1','حَاوِلِي مَرَّةً أُخْرَى.'),('no2','فَكِّرِي قَلِيلًا، ثُمَّ حَاوِلِي.'),('shown','لَا بَأْسَ. هَذَا هُوَ الْجَوَابُ الصَّحِيحُ.'),('done','مُبَارَكٌ! أَكْمَلْتِ الدَّرْسَ.'),('open','فَتَحْتِ مَكَانًا جَدِيدًا فِي مَدِينَةِ الْعُلُومِ!'),('jump','اقْفِزِي إِلَى الْجَوَابِ الصَّحِيحِ.'),('hunt','اجْمَعِي الْعَيِّنَاتِ الصَّحِيحَةَ فَقَطْ.'),('grad','أَلْفُ مُبَارَكٍ يَا فَاطِمَةُ! أَكْمَلْتِ كِتَابَ الْعُلُومِ كُلَّهُ. الْحَمْدُ لِلَّهِ.')]
EX=[e if e[0]!='ok4' else('ok4','بَارَكَ رَبِّي فِيكِ! أَنْتِ عَالِمَةٌ ذَكِيَّةٌ.') for e in EX]
def phrase(ph,last):
    w=ph.split();out=[]
    joined=False
    for i,x in enumerate(w):
        core=strip(x)
        if core.endswith('وا') and len(core)>3:x=x[:-1]
        if x.endswith('ى') and core not in('إلى','على'):x=x[:-1]+'ا'
        x=re.sub('^ا(سْم)','اِ\\1',x)
        if i==len(w)-1:
            if 'ة' in x[-3:]:x=x[:x.rindex('ة')]+'هْ'
            elif last and len(w)>1 and re.search('[\u064c\u064d\u064e\u064f\u0650]$',x) and x[-2] not in 'اويى':x=re.sub('[\u064c\u064d\u064e\u064f\u0650]$','ْ' if '\u0651' not in x[-3:] else '',x)
        if out and x.startswith('ال') and not joined and strip(out[-1]) not in('إلى','على') and out[-1][-1] not in '،':
            prev=out.pop()
            if prev[-1] in 'اوي' :prev=prev[:-1]
            if x.startswith('الْ'):rest='لْ'+x[3:]
            elif x[2] in '\u0650\u064e\u0651':rest='ل'+x[2:]
            else:rest=x[2:]
            out.append(prev+rest);joined=True;continue
        joined=False
        if out and x[0] in 'أإآ' and out[-1][-1]!='،':out[-1]+='،'
        out.append(x)
    r=' '.join(out)
    r=re.sub(r'(\S)\u0651([\u064b\u064c\u064d])',r'\1ْ\1\2',r)
    def f(m):return m.group(0) if r[:m.start()].endswith('ل') or m.start()==0 or r[m.start()-1] in ' ' else f"{m[1]}ْ{m[1]}{m[2]}{m[3]}"
    return re.sub(r'([\u0621-\u064a])\u0651([\u064e\u064f\u0650])([اوي](?![\u064b-\u0652]))',f,r)
def tts(s):
    s=re.sub('([\u064b-\u0650])\u0651','\u0651\\1',s)
    out=''
    for m in re.finditer(r'([^.!؟:،]+)([.!؟:،])',s):
        d=m[2];out+=phrase(m[1].strip(),d in '.!؟')+('،' if d==':' else d)+' '
    out=out.strip()
    return re.sub('،+','،',out)
if __name__=='__main__':
    CH,L=load();L=[(k,tts(v)) for k,v in EX+L];assert len({k for k,_ in L})==len(L)
    B=[];
    for k,v in L:
        if not B or sum(len(x[1])+2 for x in B[-1][2])+len(v)>2300:B.append([f'sc_{len(B):02d}','Mehdi',[]])
        B[-1][2].append([k,v])
    json.dump(B,open('boxes.json','w'),ensure_ascii=False);print(len(L),len(B),sum(len(v) for _,v in L))
    for k,v in L[:14]+L[14:70:3]+L[100:230:9]:print(k,v)
    print([ (k,v) for k,v in L if re.search('[a-z0-9.]{2}|ال[اأ]',v.replace('...',''))][:9])
