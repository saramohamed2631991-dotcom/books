import re,json
T='\u064b\u064c\u064d\u064e\u064f\u0650\u0651\u0652\u0670'
strip=lambda s:''.join(c for c in s if c not in T)
# Arabic: words (vocalised, English); sentences (vocalised, English)
A=[
("مَكْتَبَة|library;مِيَاه|waters;مُسَابَقَة|competition;فَوَاكِه|fruits;رِسَالَة|letter;مُنْتَبِه|paying attention;نَبَاتَات|plants;سَفِينَة|ship;بُيُوت|houses;حَقِيبَة|bag",
 "زَارَتْ فَاطِمَةُ الْمَكْتَبَةَ|Fatima visited the library.;فِي الْحَدِيقَةِ شَجَرَةٌ كَبِيرَةٌ|There is a big tree in the garden.;كَتَبَتِ الْبِنْتُ رِسَالَةً جَمِيلَةً|The girl wrote a beautiful letter.;وَصَلَتِ السَّفِينَةُ فِي الصَّبَاحِ|The ship arrived in the morning.;سَمِعْتُ صَوْتَ مِيَاهِ الْبَحْرِ|I heard the sound of the sea water."),
("الشَّمْس|the sun;الْقَمَر|the moon;السَّمَاء|the sky;الصَّدِيق|the friend;الْبَقَرَة|the cow;الدَّجَاجَة|the hen;النَّافِذَة|the window;الْمَزْرَعَة|the farm;الطَّرِيق|the road;الزُّهُور|the flowers",
 "يَسْقِي الْفَلَّاحُ الزُّهُورَ كُلَّ يَوْمٍ|The farmer waters the flowers every day.;تَشْرَبُ الْبَقَرَةُ مِنَ النَّهْرِ|The cow drinks from the river.;تُشْرِقُ الشَّمْسُ فَوْقَ الْمَزْرَعَةِ|The sun rises over the farm.;جَلَسَ الصَّدِيقُ تَحْتَ الشَّجَرَةِ|The friend sat under the tree.;رَكَضَ الْحِصَانُ فِي الطَّرِيقِ الطَّوِيلِ|The horse ran along the long road."),
("أُسْرَة|family;إِجَابَة|answer;اِسْم|name;أَسْعَار|prices;إِشَارَة|sign;اِنْتِبَاه|attention;أَلْوَان|colours;اِجْتِهَاد|hard work;إِنْسَان|human being;اِمْتِحَان|exam",
 "أَكَلَ أَحْمَدُ تُفَّاحَةً لَذِيذَةً|Ahmad ate a delicious apple.;اِشْتَرَتْ أُمِّي خُبْزًا وَجُبْنًا|My mother bought bread and cheese.;اِنْتَظَرَ التَّاجِرُ أَمَامَ الْمَتْجَرِ|The merchant waited in front of the shop.;أُحِبُّ الْعِنَبَ أَكْثَرَ مِنَ التُّفَّاحِ|I like grapes more than apples.;اِسْتَخْدَمَتْ أُخْتِي أَلْوَانًا جَمِيلَةً|My sister used beautiful colours."),
("سُؤَال|question;رَأْس|head;بِئْر|well;مُؤْمِن|believer;أَسْئِلَة|questions;رَائِحَة|smell;فَائِدَة|benefit;عَائِلَة|family;مُؤَلِّف|author;مَسْأَلَة|problem to solve",
 "سَأَلَ الْقَائِدُ سُؤَالًا صَعْبًا|The leader asked a hard question.;رَائِحَةُ الْغَابَةِ جَمِيلَةٌ بَعْدَ الْمَطَرِ|The forest smells lovely after the rain.;شَرِبَتِ الطُّيُورُ مِنَ الْبِئْرِ|The birds drank from the well.;يَقْرَأُ الْمُؤَلِّفُ قِصَّةً عَنِ الْعَائِلَةِ|The author reads a story about the family.;اِمْتَلَأَتِ السَّلَّةُ بِالْفَوَاكِهِ|The basket was filled with fruit."),
("مُسْتَشْفَى|hospital;حَلْوَى|sweets;كُرْسِي|chair;عَصَا|stick;مَبْنَى|building;مَرْمَى|goal (football);ذَكِي|clever;كُبْرَى|biggest (feminine);قَوِي|strong;يَرْعَى|he looks after",
 "مَشَى الْفَتَى إِلَى الْمُسْتَشْفَى|The boy walked to the hospital.;رَمَى أَخِي كُرَةَ الثَّلْجِ|My brother threw the snowball.;بَنَى جَدِّي بَيْتًا عَلَى الْجَبَلِ|My grandfather built a house on the mountain.;يَجْرِي الْغَزَالُ نَحْوَ الْوَادِي|The gazelle runs towards the valley.;أَعْطَى الْمُعَلِّمُ هَدِيَّةً لِلطَّالِبِ الذَّكِيِّ|The teacher gave a gift to the clever student."),
("مَاء|water;هَوَاء|air;شَاطِئ|beach;لُؤْلُؤ|pearls;جُزْء|part;مَسَاء|evening;قَارِئ|reader;هُدُوء|calm;دَوَاء|medicine;مَبْدَأ|principle",
 "شَرِبْتُ مَاءً بَارِدًا فِي الْمَسَاءِ|I drank cold water in the evening.;رَأَيْتُ ضَوْءًا بَعِيدًا|I saw a distant light.;اِشْتَرَيْتُ كِتَابًا جَدِيدًا وَقَلَمًا|I bought a new book and a pen.;يَبْدَأُ الدَّرْسُ فِي هُدُوءٍ|The lesson begins calmly.;الْهَوَاءُ فِي الْمَدِينَةِ دَافِئٌ|The air in the city is warm."),
("كَتَبُوا|they wrote;هَذَا|this;لَكِنْ|but;هَؤُلَاءِ|these people;ذَلِكَ|that;لَعِبُوا|they played;الَّذِي|who (one boy);الَّتِي|who (one girl);الَّذِينَ|who (many);هَكَذَا|like this",
 "صَعِدُوا إِلَى الْقَمَرِ وَعَادُوا|They went up to the moon and came back.;هَذَا هُوَ الْكَوْكَبُ الَّذِي رَأَيْنَاهُ|This is the planet that we saw.;ذَهَبُوا وَلَكِنَّهُمْ لَمْ يَتَأَخَّرُوا|They went, but they were not late.;هَؤُلَاءِ هُمُ الطُّلَّابُ الَّذِينَ نَجَحُوا|These are the students who passed.;جَمَعُوا الصُّخُورَ ثُمَّ رَجَعُوا مَسَاءً|They collected the rocks, then returned in the evening."),
("",
 "ذَهَبَتْ فَاطِمَةُ مَعَ عَائِلَتِهَا إِلَى الْقَرْيَةِ|Fatima went with her family to the village.;اِسْتَقْبَلَتْهُمُ الْجَدَّةُ بِابْتِسَامَةٍ جَمِيلَةٍ|Grandma welcomed them with a lovely smile.;لَعِبَ الْأَطْفَالُ تَحْتَ أَشْجَارِ الزَّيْتُونِ|The children played under the olive trees.;وَفِي الْمَسَاءِ عَادُوا وَهُمْ سُعَدَاءُ|In the evening they came back happy.;"
 "سَقَطَ قَلَمُ سَارَةَ فِي الطَّرِيقِ|Sarah's pen fell on the road.;بَحَثَتْ عَنْهُ كَثِيرًا وَلَمْ تَجِدْهُ|She looked for it a lot and did not find it.;رَأَتْهُ صَدِيقَتُهَا فَأَعَادَتْهُ إِلَيْهَا|Her friend saw it and gave it back to her.;شَكَرَتْهَا سَارَةُ عَلَى أَمَانَتِهَا|Sarah thanked her for her honesty.;"
 "اِقْتَرَبَ شَهْرُ رَمَضَانَ الْمُبَارَكُ|The blessed month of Ramadan is near.;نَظَّفْنَا الْبَيْتَ وَجَهَّزْنَا الطَّعَامَ|We cleaned the house and prepared the food.;وَزَّعَ أَبِي التَّمْرَ عَلَى الْجِيرَانِ|My father gave out dates to the neighbours.;وَقَرَأْنَا الْقُرْآنَ بَعْدَ الصَّلَاةِ|And we read the Qur'an after the prayer.;"
 "أَبْحَرَتِ السَّفِينَةُ فِي الصَّبَاحِ الْبَاكِرِ|The ship sailed early in the morning.;كَانَ الْبَحْرُ هَادِئًا وَالسَّمَاءُ صَافِيَةً|The sea was calm and the sky was clear.;ظَهَرَتْ أَسْمَاكٌ مُلَوَّنَةٌ قُرْبَ الشَّاطِئِ|Colourful fish appeared near the beach.;نَامَ الْمُسَافِرُونَ بَعْدَ رِحْلَةٍ طَوِيلَةٍ|The travellers slept after a long trip."),
]
# English: word|Arabic|wrong1|wrong2 ; sentence|Arabic
EN=[
("smile|ابتسامة|smil|smiel;stone|حجر|ston|stoan;brave|شجاع|brav|braev;flame|لهب|flam|flaim;shine|يلمع|shin|shien;escape|يهرب|escap|iscape;alone|وحيد|alon|alown;invite|يدعو|invit|enviet;huge|ضخم|hug|hudge;mistake|خطأ|mistak|misteak",
 "We made a cake at home.|صنعنا كعكة في البيت.;The brave girl rode her bike.|ركبت البنت الشجاعة دراجتها.;I like to hike by the lake.|أحب المشي قرب البحيرة.;She wrote nine names in white ink.|كتبت تسعة أسماء بحبر أبيض.;The sunshine woke me up at nine.|أيقظني ضوء الشمس في التاسعة."),
("chicken|دجاجة|chiken|shicken;thunder|رعد|tunder|thander;shelter|مأوى|chelter|sheltr;whisper|يهمس|wisper|whispir;kitchen|مطبخ|kichen|kitshen;thirsty|عطشان|thersty|firsty;fresh|طازج|frech|frash;branch|غصن|bransh|brantch;wheel|عجلة|weel|wheal;bathroom|حمام|bathrom|bafroom",
 "The sheep are in the shade.|الخراف في الظل.;Which chicken laid three eggs?|أي دجاجة باضت ثلاث بيضات؟;She washed the fresh fish.|غسلت السمك الطازج.;They think the path is short.|يظنون أن الطريق قصير.;When will the farmer catch the chick?|متى سيمسك المزارع الكتكوت؟"),
("street|شارع|streat|stret;cheese|جبن|chease|chese;peach|خوخ|peech|pech;toast|خبز محمص|tost|towst;train|قطار|trane|trayn;clean|نظيف|cleen|clen;coast|ساحل|cost|cowst;playground|ملعب|plaground|playgrownd;yellow|أصفر|yelow|yelloe;needle|إبرة|neadle|nedle",
 "We need bread, meat and cheese.|نحتاج إلى خبز ولحم وجبن.;The train waits in the rain.|القطار ينتظر تحت المطر.;Please clean the green seat.|من فضلك نظف المقعد الأخضر.;I eat oatmeal every day.|آكل الشوفان كل يوم.;A yellow boat sails to the coast.|يبحر قارب أصفر إلى الساحل."),
("running|يجري الآن|runing|runnin;stopped|توقف|stoped|stopt;swimming|سباحة|swiming|swimmin;rabbit|أرنب|rabit|rabbet;butterfly|فراشة|buterfly|butterflie;hopped|قفز|hoped|hopt;squirrel|سنجاب|squirel|skwirrel;planning|تخطيط|planing|plannin;carried|حمل|carryed|caried;puddle|بركة ماء صغيرة|pudle|puddel",
 "The rabbit hopped over the puddle.|قفز الأرنب فوق بركة الماء.;We are swimming in the river.|نحن نسبح في النهر.;The squirrel carried a nut.|حمل السنجاب حبة جوز.;Lions were running in the grass.|كانت الأسود تجري في العشب.;He stopped and clapped his hands.|توقف وصفق بيديه."),
("knee|ركبة|nee|kne;wrist|معصم|rist|wrest;thumb|إبهام|thum|thumn;castle|قلعة|casle|cassel;climb|يتسلق|clim|clime;knock|يطرق|nock|knok;island|جزيرة|iland|izland;wrong|خطأ|rong|wrang;answer|جواب|anser|answar;listen|يستمع|lisen|lissen",
 "I know how to climb the wall.|أعرف كيف أتسلق الجدار.;Write your answer on the paper.|اكتب جوابك على الورقة.;My knees are cold in the snow.|ركبتاي باردتان في الثلج.;Listen to the quiet knock.|استمع إلى الطرق الهادئ.;The lamb walked to the castle.|مشى الحمل إلى القلعة."),
("because|لأن|becaus|becouse;friend|صديق|freind|frend;people|ناس|peaple|peple;beautiful|جميل|beutiful|beautifull;enough|كاف|enouf|enogh;thought|ظن|thot|thougt;different|مختلف|diffrent|diferent;believe|يصدق|beleive|belive;laugh|يضحك|laf|laught;Wednesday|الأربعاء|Wensday|Wednsday",
 "My friend said it was beautiful.|قالت صديقتي إنه جميل.;People were laughing in the street.|كان الناس يضحكون في الشارع.;I thought we had enough time.|ظننت أن لدينا وقتا كافيا.;She came back because it was late.|رجعت لأن الوقت تأخر.;They were busy on Wednesday.|كانوا مشغولين يوم الأربعاء."),
("information|معلومات|informashun|infomation;astronaut|رائد فضاء|astronot|astranaut;adventure|مغامرة|advencher|adventur;telescope|تلسكوب|teliscope|telescop;dangerous|خطير|dangerus|dangeros;education|تعليم|educashion|edukation;temperature|درجة الحرارة|temprature|temperture;invisible|غير مرئي|invisable|invisibel;invention|اختراع|invenshun|inventon;important|مهم|importent|important",
 "The astronaut looked at the planet.|نظر رائد الفضاء إلى الكوكب.;This invention is very important.|هذا الاختراع مهم جدا.;We used a telescope to see Saturn.|استخدمنا تلسكوبا لنرى زحل.;The temperature in space is dangerous.|درجة الحرارة في الفضاء خطيرة.;An adventure needs careful preparation.|المغامرة تحتاج إلى استعداد جيد."),
("",
 "Today was the first day at my new school.|كان اليوم أول يوم في مدرستي الجديدة.;My teacher asked me to sit near the window.|طلبت مني معلمتي أن أجلس قرب النافذة.;At lunch, I met a girl named Salma.|في الغداء قابلت بنتا اسمها سلمى.;Now we walk home together every day.|والآن نمشي إلى البيت معا كل يوم.;"
 "A small cat was hiding under our car.|كانت قطة صغيرة تختبئ تحت سيارتنا.;It was hungry, cold and afraid.|كانت جائعة وبردانة وخائفة.;My brother gave it some milk and a blanket.|أعطاها أخي حليبا وغطاء.;The next morning, it was ready to play.|وفي الصباح التالي كانت مستعدة للعب.;"
 "Grandma has a garden behind her house.|عند جدتي حديقة خلف بيتها.;She grows tomatoes, mint and lemons.|تزرع الطماطم والنعناع والليمون.;I water the plants when the sun goes down.|أسقي النباتات عندما تغرب الشمس.;We share the lemons with everyone we know.|نتقاسم الليمون مع كل من نعرف.;"
 "The wind was strong and the waves were high.|كانت الريح قوية والأمواج عالية.;The captain told everyone to stay calm.|طلب القبطان من الجميع أن يبقوا هادئين.;We prayed and held on to the rope.|دعونا وتمسكنا بالحبل.;At last, we saw the lights of the city.|وأخيرا رأينا أضواء المدينة."),
]
VO=[["pa1","أَحْسَنْتِ يَا فَاطِمَة"],["pa2","مُمْتَازَة"],["pa3","رَائِع"],["na1","حَاوِلِي مَرَّةً أُخْرَى"],["ha1","مَرْحَبًا، اِسْمَعِي وَاكْتُبِي"]]
VE=[["pe1","Great job, Fatima!"],["pe2","Excellent!"],["pe3","You did it!"],["ne1","Try again!"],["he1","Hello! Listen and write."]]
P=lambda s:[x.split('|') for x in s.split(';') if x]
SUN='تثدذرزسشصضطظلن'
def ttsw(s):
    s=re.sub('([\u064b-\u0650])\u0651','\u0651\\1',s)
    w=s.split();out=[]
    for i,x in enumerate(w):
        core=strip(x)
        if core.endswith('وا') and len(core)>3: x=x[:-1]              # silent alif
        if x.endswith('ى') and strip(x) not in('إلى','على'): x=x[:-1]+'ا'
        if i==len(w)-1:                                              # pause form at the end
            if 'ة' in x[-2:]: x=x[:x.rindex('ة')]+'هْ'
            if len(w)>1: x=re.sub('\u0651?[\u064c\u064d\u064e\u064f\u0650]$','ْ' if x[-1]!='ا' else '',x)
        if out and x.startswith('ال') and not out[-1].endswith('،'):
            prev=out.pop();
            if prev[-1] in 'اىوي' : prev=prev[:-1]
            rest=x[2:]    # sun: drop al; moon: keep lْ
            if x.startswith('الْ'): rest='لْ'+x[3:]
            elif x.startswith('ال\u0651'): rest='ل'+x[2:]
            else: rest=x[2:]
            out.append(prev+rest);continue
        if out and x[0] in 'أإآ' and not out[-1].endswith('،'): out[-1]+='،'
        out.append(x)
    r=' '.join(out)
    r=re.sub(r'(\S)\u0651([\u064b\u064c\u064d])',r'\1ْ\1\2',r)
    # shadda + short vowel + madd letter: write twice (not right after a bare lam at the start)
    def f(m):
        return m.group(0) if r[:m.start()].endswith('ل') else f"{m[1]}ْ{m[1]}{m[2]}{m[3]}"
    r=re.sub(r'([\u0621-\u064a])\u0651([\u064e\u064f\u0650])([اوي](?![\u064b-\u0652]))',f,r)
    r=re.sub('ِيْ$','ِي',r)
    return r+'.'
D={'ar':[],'en':[],'vo':[k for k,_ in VO+VE]};L=[]
for i,(w,s) in enumerate(A):
    d={'w':[],'s':[]}
    for t,ls in(('w',P(w)),('s',P(s))):
        for j,(v,e) in enumerate(ls):
            k=f'a{i}{t}{j}';d[t].append([k,strip(v),e]);L.append([k,'Mehdi',ttsw(v)])
    D['ar'].append(d)
for i,(w,s) in enumerate(EN):
    d={'w':[],'s':[]}
    for t,ls in(('w',P(w)),('s',P(s))):
        for j,x in enumerate(ls):
            k=f'e{i}{t}{j}';d[t].append([k]+x)
            L.append([k,'Delaney',x[0][0].upper()+x[0][1:]+('' if x[0][-1] in '.?' else '.')])
    D['en'].append(d)
L+=[[k,'Mehdi',ttsw(v)] for k,v in VO]+[[k,'Delaney',v] for k,v in VE]
json.dump(D,open('data.json','w'),ensure_ascii=False,separators=(',',':'))
# boxes: words and sentences apart, about 40 lines each
def group(k): return ('w' if k[2:3]=='w' else 's')
boxes=[]
for v in('Mehdi','Delaney'):
    for g in'ws':
        q=[[k,t] for k,vv,t in L if vv==v and group(k)==g];n=2
        c=-(-len(q)//n)
        for b in range(n):boxes.append([f'{v.lower()}_{g}{b}',v,q[b*c:(b+1)*c]])
json.dump(boxes,open('boxes.json','w'),ensure_ascii=False)
if __name__=='__main__':
    for b in boxes:print(b[0],len(b[2]),len('\n\n'.join(t for _,t in b[2])))
    for k,v,t in L:
        if v=='Mehdi':print(k,t)
