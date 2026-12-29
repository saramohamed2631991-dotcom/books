import re,json
strip=lambda s:re.sub('[\u064b-\u0652\u0670]','',s).replace('الِان','الان')
def load():
    CH=[];L=[]
    for f in('c1.txt','c2.txt','c3.txt'):
        for ln in open(f,encoding='utf8').read().split('\n'):
            if not ln.strip():continue
            k,r=ln.split(' ',1)
            if k=='#':a=r.split('|');CH.append(dict(ic=a[0],c=a[1],n=a[2],e=a[3],ls=[],g=[]))
            elif k=='##':a=r.split('|');CH[-1]['ls'].append(dict(n=a[0],e=a[1],p=[]))
            elif k=='P':CH[-1]['ls'][-1]['p'].append(dict(raw=r,t=strip(r),q=[]))
            elif k=='V':
                lay,its=r.split(' ',1);CH[-1]['ls'][-1]['p'][-1]['v']=[lay]+[i.split(' ',1) for i in its.split(';')]
            elif k=='G':CH[-1]['g'].append(r.split('|'))
            else:
                a=r.split('|');q=dict(k=k,raw=a[0],q=strip(a[0]))
                if k=='w':q['a']=a[1];q['en']=a[2]
                if k=='n':q['a']=a[1]
                if k=='c':q['o']=a[1:];assert len(a)==4,ln
                if k=='o':q['o']=a[1].split('>');assert len(q['o'])>2
                if k=='m':q['o']=[x.split('=') for x in a[1].split(';')];assert all(len(x)==2 for x in q['o'])
                if k=='s':q['o']=[[x.split('=')[0],x.split('=')[1].split(',')] for x in a[1:]]
                CH[-1]['ls'][-1]['p'][-1]['q'].append(q)
    for i,c in enumerate(CH):
        for j,l in enumerate(c['ls']):
            for m,p in enumerate(l['p']):
                p['id']=f'{i:02d}{j}{m}';L.append(('p'+p['id'],p['raw']))
                assert p['q'] and p['v'],p
                for n,q in enumerate(p['q']):q['id']=p['id']+str(n);L.append(('q'+q['id'],q['raw']))
    return CH,L
if __name__=='__main__':
    CH,L=load();print(len(CH),[len(c['ls']) for c in CH],[len(c['g']) for c in CH],len(L),sum(len(t) for _,t in L))
    ic=set();em=set()
    for c in CH:
        for l in c['ls']:
            for p in l['p']:
                for x in p['v'][1:]:(ic if x[0][0]=='@' else em).add(x[0])
                for q in p['q']:
                    if q['k']=='m':
                        for a in q['o']:
                            if a[1][0]=='@':ic.add(a[1])
    print(sorted(ic),len(ic));print(' '.join(sorted(em)))
    from collections import Counter;print(Counter(q['k'] for c in CH for l in c['ls'] for p in l['p'] for q in p['q']))
