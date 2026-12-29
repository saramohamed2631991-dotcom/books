import re,json
def strip(s):return re.sub('[\u064b-\u0652\u0670\u0640]','',s)
def load(f,ar):
    out=[]
    for ln in open(f,encoding='utf8'):
        ln=ln.strip()
        if not ln:continue
        c,r=ln[0],ln[1:]
        if c=='#':out.append([])
        elif c=='=':
            t,m=r.split('|');out[-1].append({'t':t,'m':m,'s':[],'q':[],'g':{}})
        elif c=='?':
            p=r.split('|');assert len(p)==4,ln;out[-1][-1]['q'].append([p[0],p[1:]])
        elif c=='*':out[-1][-1]['g']=dict(x.split('=') for x in r.split('|'))
        else:out[-1][-1]['s']=[x for x in re.split(r'(?<=[.!?؟])(?<!\d\.)\s+(?!said|she said|he said)' if ar else r'(?<=[.!?])\s+(?=["A-Z])|(?<=[.!?]")\s+(?=[A-Z])',ln) if x]
    return out
A,E_=load('ar.txt',1),load('en.txt',0)
for n,D in(('ar',A),('en',E_)):
    assert len(D)==12
    for i,isl in enumerate(D):
        assert len(isl)==3
        print(n,i,[(sum(len(s.split()) for s in x['s']),max(len(s.split()) for s in x['s'])) for x in isl])
        for x in isl:
            assert len(x['q'])==2,x['t']
            if n=='en':
                assert len(x['g'])==3
                b=(x['t']+' '+' '.join(x['s'])).lower()
                for w in x['g']:assert w in b,(x['t'],w)
json.dump({'ar':A,'en':E_},open('data.json','w'),ensure_ascii=False,separators=(',',':'))
# every Arabic letter that should carry a mark has one: list suspicious letters
bad=set()
for isl in A:
    for x in isl:
        for s in x['s']:
            for w in re.findall('[\u0621-\u0652]+',s):
                for m in re.finditer('([\u0621-\u064a])(?![\u064b-\u0652])',w):
                    if m[1] in'اىويةآ' or m.end()==len(w):continue
                    if m[1]=='ل' and w[m.start()-1:m.start()] in('ا','ل','ِ') and w[m.end()+1:m.end()+2]=='ّ':continue
                    bad.add(w)
            w0=s.split()
print('check marks:',bad)
print(sum(len(s.split()) for i in A for x in i for s in x['s']),sum(len(s.split()) for i in E_ for x in i for s in x['s']))
