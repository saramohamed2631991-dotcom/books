# -*- coding: utf-8 -*-
import re,json,subprocess
B='/home/claude/books/'
def words(s): return [[p.strip() for p in x.split('=')] for x in s.split(';') if x.strip()]
def w(*a): return [x.split('=') for x in a]
S=[]
# ---------- PIP & ADAM ----------
def ep(t,ic,wd,qs): return dict(t=t,ic=ic,w=[x.split('=') for x in wd.split(';')] if wd else [],q=qs)
Q=lambda q,*o,f='':[q,list(o),f]
fat=[
ep('Ep 8: The Runaway Bunny in the Snow','🐇','حِذَاءٌ=shoes=👟;شَمْسٌ=sun=☀️;جَزَرَةٌ=carrot=🥕;شَايٌ=tea=🍵;مِزْلَجَةٌ=sled=🛷',[Q('Who was cold under the pine tree?','The rabbit','The goat','The duck'),Q('What did the children give the rabbit?','A carrot','A cake','A fish'),Q('What do we say before we drink?','Bismillah','Good night','Thank you, tea')]),
ep('Ep 9: Snowed In!','⛄','نَافِذَةٌ=window=🪟;دَلْوٌ=bucket=🪣;مَاءٌ=water=💧;جَلِيدٌ=ice=🧊',[Q('Why would the door not open?','There was deep snow outside','It was painted','Lulu was asleep on it'),Q('Who was hiding in the hay?','Lulu the cat','Pip','A rabbit'),Q('What did Fatima use to dig the snow?','Her little purple shovel','A spoon','Her shoe')]),
ep("Ep 10: Who Took the Snowman's Scarf?",'🧣','رَجُلُ الثَّلْجِ=snowman=⛄;حَجَرٌ=stone=🪨;غُصْنٌ=branch=🌿',[Q("Who took the snowman's scarf?",'The goat','The horse','The hen'),Q('Is it safe to walk on the frozen pond?','No, the ice is dangerous','Yes, always','Only when you run'),Q('What did Grandma teach about animals?','Be gentle with them','Shout at them','Chase them')]),
ep('Ep 11: The Animals Moved In!','🏠','رِيحٌ=wind=💨;مِطْرَقَةٌ=hammer=🔨;أَرِيكَةٌ=sofa=🛋️',[Q("Who was wearing Adam's boot?",'The duck','The cow','The sheep'),Q('What did the wind break?','The barn roof','The car','The bridge'),Q('Why did the animals come into the house?','They were cold','They wanted to sleep all day','They were angry')]),
ep('Ep 12: Flour Everywhere!','🍞','بَيْضَةٌ=egg=🥚;خُبْزٌ=bread=🍞;صَحْنٌ=plate=🍽️',[Q('What did they bake with Grandma?','Bread','Pizza','Biscuits'),Q('Who walked in the flour?','Lulu the cat','The goat','The horse'),Q('What did the children do before they started baking?','They washed their hands','They went to sleep','They watched TV')]),
ep('Ep 13: Who Stole the Nuts?!','🐿️','عُصْفُورٌ=sparrow=🐦;سِنْجَابٌ=squirrel=🐿️;بُومَةٌ=owl=🦉;ثَعْلَبٌ=fox=🦊',[Q('Who took the bag of nuts?','The squirrel','The owl','The fox'),Q('When does the owl sleep?','In the daytime','At night','Never'),Q('Why did they go to the forest?','To feed the birds and animals','To buy bread','To look for the sea')]),
ep("Ep 14: Grandma's Secret Box",'📦','صُنْدُوقٌ=box=📦;مِفْتَاحٌ=key=🔑;نَظَّارَةٌ=glasses=👓;فَأْرٌ=mouse=🐁;سُلَّمٌ=ladder=🪜',[Q("Who was hiding in Grandma's box?",'A little mouse','A rabbit','A frog'),Q('What did Adam do before he opened the box?','He asked permission','He shook it','He hid it'),Q('Who had the key?','Lulu the cat','The cow','Yusuf')]),
ep("Ep 15: Who's in My Mitten?!",'🧤','سَلَّةٌ=basket=🧺;قُنْفُذٌ=hedgehog=🦔;هَدِيَّةٌ=gift=🎁;صُوفٌ=wool=🧶',[Q("Who was sleeping in Fatima's mitten?",'A hedgehog','A mouse','A chick'),Q('What did Fatima do with her mitten?','She gave it to the hedgehog','She threw it away','She sold it'),Q('Where do hedgehogs like to sleep in winter?','Under the leaves','In the sea','On the roof')]),
ep('Ep 16: Come Back, Umbrella!','☂️','مِظَلَّةٌ=umbrella=☂️;مَطَرٌ=rain=🌧️;حَلَزُونٌ=snail=🐌;ضِفْدَعٌ=frog=🐸;قَوْسُ قُزَحٍ=rainbow=🌈',[Q("Who rode in Fatima's umbrella?",'The frog','The cat','The horse'),Q('Rain is a mercy from…','our Lord','the clouds','the wind'),Q('Why does the snail not need an umbrella?','His house is always with him','He can fly','He likes the fire')]),
ep('Ep 17: Who Opened the Gate?!','🐐','تُفَّاحَةٌ=apple=🍎;حَبْلٌ=rope=🪢;حَلِيبٌ=milk=🥛;حَمَلٌ=lamb=🐑',[Q('Who opened the gate?','The goat','Yusuf','Adam'),Q('What did Adam do when he knew he was wrong?','He said sorry to Yusuf','He ran away','He laughed'),Q('What did Adam learn?','Do not blame someone before you know','Never open a gate','Goats can read')]),
ep("Ep 18: Why Won't He MOVE?!",'🫏','غَيْمَةٌ=cloud=☁️;أُذُنٌ=ear=👂;نَهْرٌ=river=🏞️;خَشَبٌ=wood=🪵',[Q('Why did the donkey stop?','The bridge ahead was broken','He was sleepy','He wanted to play'),Q('Who kept everyone safe?','The donkey','The duck','The wind'),Q("What is Grandma's donkey called?",'Sabour','Lulu','Simsim')]),
ep("Ep 19: What's THAT on the Wall?!",'🌕','لَيْلٌ=night=🌃;قَمَرٌ=moon=🌕;فَانُوسٌ=lantern=🏮',[Q('Who made the huge shadow?','Simsim the baby goat','A giant','A lion'),Q('Who was missing at bedtime?','The baby goat','The cow','The hen'),Q('Who made the moon a light for us?','Our Lord','The lantern','The farmer')]),
]
sea=[
ep('Ep 1: A Seagull on My Head!','⛵','بَحْرٌ=sea=🌊;قَارِبٌ=boat=⛵;مَوْجَةٌ=wave=🌊',[Q("Who took Yusuf's bread?",'The seagull','The dolphin','Pip'),Q('What must everyone wear on the boat?','A life jacket','A crown','Pyjamas'),Q('What did Fatima say before they got into the boat?','Bismillah','Good night','Sorry')]),
ep("Ep 2: Splash! It's a Dolphin!",'🐬','دُلْفِينٌ=dolphin=🐬;ذَيْلٌ=tail=🐾;عَائِلَةٌ=family=👨‍👩‍👧‍👦',[Q('Who got splashed when the dolphin jumped?','Pip','Uncle','The fish'),Q('Why do dolphins come up to the top of the water?','To breathe','To sleep on the boat','To dry their fins'),Q('What must we never throw in the sea?','Food and bags','A look','A smile')]),
ep('Ep 3: Yusuf Caught a Boot!','🎣','شَبَكَةٌ=net=🥅;صِنَّارَةٌ=fishing rod=🎣;سَمَكَةٌ=fish=🐟;دَلْوٌ=bucket=🪣;حِذَاءٌ=shoe=👞',[Q('What did Yusuf catch?','An old boot','A whale','A crab'),Q('What did they do with the tiny fish?','They put them back in the sea to grow','They ate them','They painted them'),Q('Should you touch a jellyfish?','No, it stings','Yes, it is soft','Only with your nose')]),
ep("Ep 4: There's a Crab in the Boot!",'🦀','صَخْرَةٌ=rock=🪨;جِسْرٌ=bridge=🌉;بَيْتٌ=house=🏠;سَلْطَعُونٌ=crab=🦀;نَجْمُ الْبَحْرِ=starfish=⭐',[Q("Who was hiding in Yusuf's boot all the way home?",'The crab','A cat','A starfish'),Q('What did Uncle give the hungry cats?','One fish each','A boot','Bread'),Q('What do we say when we enter the house?','Assalamu alaikum','Goodbye','Hurry up')]),
ep("Ep 5: Who's Crying in the Fog?",'🌫️','مِصْبَاحٌ=lamp=💡;حَبْلٌ=rope=🪢;فُقْمَةٌ=seal=🦭;شَمْسٌ=sun=☀️;ضَبَابٌ=fog=🌫️',[Q('Who was crying in the fog?','A baby seal','A baby goat','Yusuf'),Q("Who ate Yusuf's bread today?",'The goat','The seagull','The seal'),Q('Why did Uncle say no sailing?','There was fog','It was too hot','The boat was sold')]),
ep('Ep 6: The Cave Talked Back!','🏝️','جَزِيرَةٌ=island=🏝️;صَدَفَةٌ=seashell=🐚;ثَعْلَبُ الْمَاءِ=otter=🦦;صُنْدُوقٌ=box=📦',[Q("Who threw the seashell on Pip's head?",'The otter','Ali','A seagull'),Q('Why did the cave answer Yusuf?','It was an echo','A man lived there','Pip was hiding'),Q('What do we do when we find something that belongs to someone?','Give it back','Keep it','Break it')]),
]
quran=[
ep("Ep 1: The Bee",'🐝','نَحْلَةٌ=bee=🐝;عَسَلٌ=honey=🍯',[Q('Which surah is named after the bee?','An-Nahl','Al-Fil','An-Naml'),Q('What comes from bees that is a healing for people?','Honey','Milk','Silk')]),
ep("Ep 2: The Elephant",'🐘','فِيلٌ=elephant=🐘',[Q('Which surah is named after the elephant?','Al-Fil','An-Nahl','Al-Baqarah'),Q('What did Allah send against the army of the elephant?','Birds with stones','A flood','A strong wind'),Q('What did that army want to destroy?',"The Ka'bah",'A ship','A farm')]),
ep("Ep 3: The Ant",'🐜','نَمْلَةٌ=ant=🐜',[Q('Which surah is named after the ants?','An-Naml','An-Nahl','Al-Fil'),Q('Which prophet heard the ant speak and smiled?','Sulayman عليه السلام','Nuh عليه السلام','Yunus عليه السلام'),Q('What did the ant tell the other ants to do?','Go into your homes','Climb a tree','Go to sleep')]),
ep("Ep 4: The Bird with a Crown!",'🐦','',[Q('Which bird told Prophet Sulayman about the queen of Saba?','The hoopoe','The owl','The eagle'),Q('In which surah is the story of the hoopoe?','An-Naml','Al-Fil','Al-Kawthar'),Q('What does the hoopoe have on its head?','A crown of feathers','A hat','Two horns')]),
ep("Ep 5: The Weakest House!",'🕷️','عَنْكَبُوتٌ=spider=🕷️',[Q("Which surah is named after the spider?","Al-'Ankabut",'An-Naml','Al-Baqarah'),Q('What does the Qur\'an call the weakest of houses?',"The spider's house","The bee's house","The bird's nest"),Q('Who is the only One we should truly rely on?','Allah','A strong man','A big house')]),
ep("Ep 6: Moo! The Cow's Big Lesson!",'🐄','حَلِيبٌ=milk=🥛;عُشْبٌ=grass=🌿;بَقَرَةٌ=cow=🐄',[Q("What is the longest surah in the Qur'an?",'Al-Baqarah','Al-Fil','Al-Ikhlas'),Q('What was the lesson of the cow story?','Do good things right away','Ask many questions first','Wait until tomorrow'),Q('What colour was the cow in the story?','Bright yellow','Blue','Black')]),
ep('Ep 7: Sparks and Speed!','🐎','حِصَانٌ=horse=🐎',[Q("Which surah begins with the running horses?","Al-'Adiyat",'Al-Fil','Quraysh'),Q('What flies from the stones when the horses run?','Sparks','Water','Feathers'),Q('What should we always do for our blessings?','Thank Allah','Forget them','Hide them')]),
ep('Ep 8: The GIANT Whale!','🐋','بَحْرٌ=sea=🌊;سَفِينَةٌ=ship=🚢;حُوتٌ=whale=🐋;شَاطِئٌ=beach=🏖️',[Q('Which prophet was inside the whale?','Yunus عليه السلام','Musa عليه السلام','Isa عليه السلام'),Q('What did Prophet Yunus do inside the whale?','He remembered and called on Allah','He slept for a year','He built a boat'),Q('How do whales breathe?','Air, through a blowhole','Water, like fish','They do not breathe')]),
ep('Ep 9: The Special Camel!','🐪','صَحْرَاءُ=desert=🏜️;جَمَلٌ=camel=🐪',[Q('Which prophet had the special she-camel as a sign?','Salih عليه السلام','Yunus عليه السلام','Nuh عليه السلام'),Q("What is inside a camel's hump?",'Fat','Water','Sand'),Q('What was the lesson?','Take turns and be kind to animals','Drink first','Run in the sand')]),
ep('Ep 10: BZZZ! Tiny Wings, BIG Lesson!','🪰','ذُبَابَةٌ=fly=🪰;بَعُوضَةٌ=mosquito=🦟;صَابُونٌ=soap=🧼;زَهْرَةٌ=flower=🌸',[Q('Who alone can create even a tiny fly?','Allah','A king','A scientist'),Q('Why do we cover our food?','Flies can carry germs','Food likes the dark','To make it bigger'),Q('What does a fly use to taste?','Its feet','Its wings','Its ears')]),
ep('Ep 11: Who Holds Them Up?','🦅','رِيشَةٌ=feather=🪶;بَيْضَةٌ=egg=🥚;طَائِرٌ=bird=🐦',[Q('Who holds the birds up in the sky?','Allah, the Most Merciful','The clouds','The trees'),Q('What are bird bones like?','Hollow, like straws','Full of stones','Made of water'),Q('What kind thing can we do for birds on a hot day?','Give them water','Chase them','Shout at them')]),
]
des=[
ep('Ep 7: The Great Pomegranate Fight!','🐒','',[Q('Who found the pomegranate?','Spiky the hedgehog','Feelo','Granny Salma'),Q('What animals are Moko, Kiki and Tiko?','Monkeys','Rabbits','Foxes'),Q('What did the friends learn?','Love for your brother what you love for yourself','Take the biggest piece','Hide your food')]),
ep('Ep 8: Roar or Squeak?!','🦁','',[Q('Who could only squeak?','Leo the lion cub','Feelo','Pip'),Q("What helped Leo roar?","Feelo's giant sneeze",'A drum','A song'),Q('What did the friends learn?','To be gentle with others','To laugh at others','To shout loudly')]),
ep('Ep 9: Monkeys in the Tent!','⛺','',[Q('Who remembered where everything landed?','Feelo','Leo','Zip and Zap'),Q('What did Adam do when he was angry?','He took a breath and calmed down','He broke the tent','He went home'),Q('Who is the strong person?','The one who controls himself when angry','The one who shouts','The one who throws things')]),
ep('Ep 10: Troublemaker at the Lake!','🦩','',[Q('What animal is Bako?','A pelican','A flamingo','A duck'),Q('What did Bako take from the flamingo sisters?','Their shells','Their shoes','Their books'),Q("What did they learn about friends' things?",'Do not take them, even as a joke','Hide them','Throw them in the lake')]),
ep('Ep 11: Where Did Mimi Go?!','🐑','',[Q('Who was lost?','Mimi the lamb','Leo','A chick'),Q('Who remembered seeing Mimi?','Feelo','Bako','Pip'),Q('What did Granny Salma teach?','Be merciful to others','Be the fastest','Never help')]),
ep('Ep 12: The Great Watermelon Race!','🍉','',[Q('Where was the tenth watermelon?','Under Granny Salma','In the sea','In the cart'),Q("What is Uncle Sami's job?",'He grows watermelons','He drives a bus','He bakes bread'),Q('What did they learn?','Every good deed is charity','Only money is charity','Keep everything')]),
ep('Ep 13: Hide! Hide!','🏜️','',[Q('Why did nobody believe the meerkats?','They had shouted as a joke before','They whispered','They were asleep'),Q('Who remembered the way in the storm?','Feelo','Hoppy','Momo'),Q('What must we not do, even to make people laugh?','Tell lies','Smile','Tell stories')]),
ep('Ep 14: Feelo Is Stuck!','🗝️','',[Q('Where was the key?',"On Spiky's back",'In the pond','In a tree'),Q('Where did Feelo get stuck?','In the grape tunnel','In a boat','In a box'),Q('Planting a tree that others eat from is…','a charity','a waste of time','a game only')]),
ep('Green Oasis Ep 1: Catch That Egg!','🥚','',[Q('How did the egg fall out of the nest?','Feelo fanned it with his ears','A fox took it','It walked'),Q('Who did the chick call Mama?','Feelo','Pip','Bako'),Q('What did they learn?','To help each other','To race alone','To hide eggs')]),
ep('Green Oasis Ep 2: Frogs EVERYWHERE!','🐸','',[Q('Where was little Dot hiding?',"In Feelo's trunk",'In a shoe','Under a leaf'),Q('What scared the frogs?','Running after them','Soft voices','The moon'),Q('Where is the home of the frogs?','The lotus lake','The tent','The mountain')]),
]
sto=[]
ST=[('Ep 1: The Secret of the Little Palm Tree','🌴'),("Ep 2: Uncle Hamid's red bag",'👜'),('Ep 3: Fishing with Uncle Yaqub','🎣'),('Ep 4: Saeed watches the sheep','🐑'),('Ep 5: The Secret Breakfast','🍳'),('Ep 6: The Broken Jug','🏺'),('Ep 7: The Boy in the Cave','🏜️'),('Ep 8: The Runaway Camel','🐪'),('Ep 9: Bilal and the Pigeon','🕊️')]
SQ=[[Q('Why did Uncle Salim plant a palm tree when he was old?','So that people after him can eat','To sell it tomorrow','To climb it')],[Q('What did Saeed do with the bag he found?','He gave it back to its owner','He kept it','He threw it away')],[Q('What did Saeed learn while he was fishing?','To be patient','To be fast','To be loud')],[Q('Why did Saeed not go to play at the river?','He kept his promise to watch the sheep','He was asleep','He did not like water')],[Q('Who did Saeed and Huda make breakfast for?','Their mother','Their teacher','A camel')],[Q('What did Khalid do after he broke the jug?','He said sorry','He hid','He blamed Saeed')],[Q('What did Saeed do with his little food?','He shared it','He hid it','He dropped it')],[Q('What did Mazin know how to do?','Read tracks on the ground','Fly a kite','Swim far')],[Q('What did Bilal learn?','To be kind to animals','To throw far','To run fast')]]
EMO=dict(dates='🌴',water='💧',village='🏘️',market='🏪',camel='🐪',bag='👜',bread='🍞',sea='🌊',boat='⛵',net='🥅',fish='🐟',mountain='⛰️',sheep='🐑',tree='🌳',grass='🌿',egg='🥚',milk='🥛',plate='🍽️',cup='☕',jug='🏺',friend='🧑‍🤝‍🧑',sand='🏜️',storm='🌪️',rope='🪢',track='🐾',pigeon='🕊️',wheat='🌾',nest='🪺',palm='🌴',well='',clay='',cave='',caravan='',hill='',stick='🦯',wing='🪽')
for i in range(1,10):
    s=open(f'st{i}.js').read()
    m=re.search(r"\{([^{}]*?saeed: '[^{}]*)\}",s).group(1)
    wd=[(k,v) for k,v in re.findall(r"(\w+): '([^']+)'",m) if k in EMO]
    if i==1: wd=[x for x in wd if x[0]!='dates']
    ln=[[a,e.replace("\\'","'")] for a,e in re.findall(r"ar: '([^']+)', en: (?:'((?:[^'\\]|\\.)+)'|\"[^\"]+\")",s) if e]+[[a,e] for a,e in re.findall(r"ar: '([^']+)', en: \"([^\"]+)\"",s)]
    sto.append(dict(t=ST[i-1][0],ic=ST[i-1][1],w=[[v,{'palm':'palm tree','jug':'water jug','track':'footprint'}.get(k,k),EMO[k]] for k,v in wd],d=ln,q=SQ[i-1]))
det=[
ep('Ep 4: The Lost Teddy Bear','🧸','سَعِيدٌ=happy=😊;حَزِينٌ=sad=😢;خَائِفٌ=scared=😨;مُتْعَبٌ=tired=😫',[Q('Whose teddy bear was lost?',"Yusuf's","Pip's","Fatima's")]),
ep('Ep 7: Where Is the Sun?','🌦️','شَمْسٌ=sun=☀️;غَيْمَةٌ=cloud=☁️;مَطَرٌ=rain=🌧️;رِيحٌ=wind=💨',[]),
ep('Ep 8: The Monster in the Attic!','🔦','سَاعَةٌ=clock=🕰️;كُرْسِيٌّ=chair=🪑;مِرْآةٌ=mirror=🪞;مِظَلَّةٌ=umbrella=☂️;مِصْبَاحٌ=flashlight=🔦;صُنْدُوقٌ=box=📦',[Q('Was there a real monster in the attic?','No','Yes, a big one','Yes, two')]),
ep('Ep 9: The Glowing Eyes!','👀','وَاحِدٌ=one=1️⃣;اِثْنَانِ=two=2️⃣;ثَلَاثَةٌ=three=3️⃣;أَرْبَعَةٌ=four=4️⃣',[]),
ep('Ep 10: The Door That Opened by Itself!','🚪','مَفْتُوحٌ=open=;مُغْلَقٌ=closed=;بَارِدٌ=cold=🥶;حَارٌّ=hot=🥵;قَدِيمٌ=old=;جَدِيدٌ=new=',[Q('Which two are opposites?','Open and closed','Hot and new','Old and cold')]),
]
P='https://www.arabicschoolforkids.com/'
S.append(dict(id='p',n="Pip & Adam's World",ar='عَالَمُ بِيب وَآدَمَ',ic='🦜',c='#12a86b',c2='#0b7d4e',l='#dff8ea',v='watched the episode or played its game',ch=[
 dict(t='Fatima Comes to Play',u=P+'fatima-comes-to-visit',a=fat),dict(t='Adam and the Blue Sea',u=P+'adam-and-the-blue-sea',a=sea),dict(t="Animals in the Qur'an",u=P+'animals-in-the-quran',a=quran),dict(t='Friends of the Desert and the Green Oasis',u=P+'the-friends-of-the-desert',a=des),dict(t="Pip's Story Time",u=P+'pip-storytime',a=sto),dict(t='Little Detectives',u=P+'pip-and-adam-little-detectives',a=det)]))
# ---------- CONVERSATION ----------
T=[]
for f in('talks.txt','talks2.txt'):
    cur=None
    for ln in open(f).read().split('\n'):
        if ln.startswith('# '):
            a=ln[2:].split('|');cur=dict(t=a[0],ar=a[1],ic=a[2],w=[],q=[],d=[]);T.append(cur)
        elif ln.startswith('W:'): cur['w']=words(ln[2:])
        elif re.match(r'^[A-Z]: ',ln) and not ln.startswith('Q:'):
            a,e=ln[3:].split(' = ');cur['d'].append([re.sub(r'[\[\]]','',a).strip(),e.strip()])
CN=['Hello and My Day','Out and About','Life at Home','Travel and Town','Feelings and Friends']
S.append(dict(id='c',n='Arabic Conversation',ar='الْمُحَادَثَةُ الْعَرَبِيَّةُ',ic='💬',c='#f0762b',c2='#c4540f',l='#ffeddd',v='practised this conversation',ch=[dict(t=CN[i],u=P+'arabic-listening-and-speaking-program',a=T[i*10:i*10+10]) for i in range(5)]))
# ---------- WORDS ----------
W=[]
for ln in open('dict.txt').read().strip().split('\n'):
    a=ln.split('|')
    if len(a)<4: continue
    W.append(dict(t=a[0],ar=a[1],ic=words(a[3])[0][2],w=words(a[3]),q=[]))
n=len(W);k=-(-n//4)
WN=['Me and My Food','My World','Animals and Nature','Out and About']
S.append(dict(id='w',n='Arabic Words',ar='الْكَلِمَاتُ',ic='🍎',c='#e0527f',c2='#b02f5b',l='#ffe6ee',v='learned these words',ch=[dict(t=WN[i],u=P+'arabic-word-heroes',a=W[i*k:i*k+k]) for i in range(4)]))
# ---------- LETTERS ----------
NM="أ Alif,ب Baa,ت Taa,ث Thaa,ج Jeem,ح Haa,خ Khaa,د Daal,ذ Dhaal,ر Raa,ز Zay,س Seen,ش Sheen,ص Saad,ض Daad,ط Taa (heavy),ظ Dhaa (heavy),ع 'Ayn,غ Ghayn,ف Faa,ق Qaaf,ك Kaaf,ل Laam,م Meem,ن Noon,ه Haa (light),و Waaw,ي Yaa".split(',')
HW={}
for ln in open('hw.txt').read().strip().split('\n'):
    a=ln.split('|')
    if len(a)>1: HW[a[0].strip()]=words(a[1])
L=[]
for x in NM:
    c,nm=x.split(' ',1); ws=HW.get(c) or HW.get({'أ':'ا'}.get(c,c)) or HW.get('هـ') 
    L.append(dict(t=nm,ar=c,ic=ws[0][2],w=ws,lt=c,q=[]))
S.append(dict(id='l',n='Arabic Letters',ar='الْحُرُوفُ',ic='🔤',c='#2f86e6',c2='#1a61b3',l='#e2f0ff',v='practised this letter',ch=[dict(t=f'Letters {i*7+1} to {i*7+7}',u=P+'arabic-letter-heroes',a=L[i*7:i*7+7]) for i in range(4)]))
# ---------- GRAMMAR ----------
js=open(B+'grammarworld/index.html').read()
i=js.index('const LESSONS=[');j=js.index('\n];',i) if '\n];' in js[i:] else js.index('];',i)
open('les.js','w').write(js[i:j+3]+';console.log(JSON.stringify(LESSONS.map(l=>({w:l.w,ar:l.ar,en:l.en,ex:l.ex,q:l.q}))))')
LS=json.loads(subprocess.check_output(['node','les.js']))
GN=['Word Garden','Sentence City','Verb Mountain','Treasure Sea','Oasis of Endings','Grammar Sky']
gi=['🌷','🏙️','⛰️','🐚','🌴','⭐']
G=[[] for _ in GN]
FX={(3,0):'Which word means “he drinks”?',(3,1):'Which word means “she reads”?',(4,0):'The cat is IN the box. Choose the helper.',(4,1):'The cat is ON the box. Choose the helper.',(21,0):'How do we say “two pens”?',(34,0):'The cat is BEHIND the box. Choose the word.'}
for li,l in enumerate(LS,1):
    for qi,q in enumerate(l['q']):
        if (li,qi) in FX: q[1]=FX[(li,qi)]
        if q[0]=='f': q[1]=q[1].rstrip('.')+('' if '?' in q[1] else '?')
for l in LS:
    qs=[]
    for q in l['q']:
        if q[0]=='c': qs.append([q[1],q[3],q[4],q[2] or ''])
        elif q[0]=='f':
            ws=q[2].split(' ');o=[ws[q[3]]]+[z for m,z in enumerate(ws) if m!=q[3]]
            if len(set(o))==len(o) and len(o)>2: qs.append([q[1].replace('Tap','Which word is'),o[:4],q[4],q[2]])
    G[l['w']].append(dict(t=l['en'],ar=l['ar'],ic=gi[l['w']],w=[],d=[[e[0],e[1]] for e in l['ex']],dw=1,q=qs))
S.append(dict(id='g',n='Grammar World',ar='عَالَمُ النَّحْوِ',ic='🌸',c='#8a55d6',c2='#6433ab',l='#f0e7ff',v='finished this lesson',ch=[dict(t=GN[i],u=P+'fatimagrammarworld',a=G[i]) for i in range(6)]))
# ---------- QAIDA & TAJWEED ----------
def t(ti,ar,ic,*q): return dict(t=ti,ar=ar,ic=ic,w=[],q=list(q))
qa=[
t('Fatha, Kasra and Dhamma','الْحَرَكَاتُ','✏️',['Which sign is under the letter?',['Kasra','Fatha','Dhamma'],'Kasra is written under the letter and says a short “i”.','بِ'],['Which one says “ba”?',['بَ','بِ','بُ'],'Fatha says a short “a”.',''],['Which one says “bu”?',['بُ','بَ','بِ'],'Dhamma says a short “u”.',''],['Which sign is this?',['Fatha','Kasra','Dhamma'],'Fatha is a small line above the letter.','تَ']),
t('Tanween','التَّنْوِينُ','🔔',['What sound does tanween add at the end of a word?',['n','m','s'],'Tanween is an extra noon sound at the end of a word.',''],['Which one says “ban”?',['بًا','بٍ','بٌ'],'Two fathas say “an”.',''],['Which one says “bun”?',['بٌ','بًا','بٍ'],'Two dhammas say “un”.',''],['Which one says “bin”?',['بٍ','بٌ','بًا'],'Two kasras say “in”.','']),
t('Long vowels (Madd letters)','حُرُوفُ الْمَدِّ','📏',['Which are the three madd letters?',['ا و ي','ب ت ث','س ش ص'],'Alif, waw and yaa stretch the sound.',''],['How long do we stretch a natural madd?',['2 counts','6 counts','1 count'],'Natural madd is always two counts.',''],['Which one says “baa”?',['بَا','بُو','بِي'],'Alif after a fatha.',''],['Which one says “boo”?',['بُو','بَا','بِي'],'Waw after a dhamma.','']),
t('Sukoon','السُّكُونُ','🤫',['What does sukoon mean?',['The letter has no vowel','The letter is doubled','The letter is long'],'We stop on the letter without a, i or u.',''],['Which letter has a sukoon?',['بْ','بَ','بِ'],'Sukoon is a small circle above the letter.',''],['How do we read this word?',['qad','qada','qadi'],'The daal has a sukoon, so it has no vowel.','قَدْ']),
t('Shadda','الشَّدَّةُ','💪',['What does shadda do to a letter?',['It doubles it','It hides it','It makes it silent'],'We press the letter as if it were there twice.',''],['Which letter has a shadda?',['بَّ','بَ','بْ'],'Shadda looks like a tiny w above the letter.',''],['Shadda is the same as two letters. The first one has a…',['sukoon','fatha','dhamma'],'First a letter with sukoon, then the same letter with a vowel.','']),
t('Sun letters','اللَّامُ الشَّمْسِيَّةُ','☀️',['With a sun letter, do we say the laam of “al”?',['No, it is silent','Yes, clearly','Only at night'],'We skip the laam and press the sun letter.','الشَّمْس'],['Which word has a sun letter?',['الشَّمْس','الْقَمَر','الْبَيْت'],'We say “ash-shams”.',''],['How many sun letters are there?',['14','5','28'],'There are 14 sun letters and 14 moon letters.','']),
t('Moon letters','اللَّامُ الْقَمَرِيَّةُ','🌙',['With a moon letter, do we say the laam of “al”?',['Yes, clearly','No, it is silent','Only when we stop'],'We say the laam with a sukoon.','الْقَمَر'],['Which word has a moon letter?',['الْقَمَر','الشَّمْس','النُّور'],'We say “al-qamar”.',''],['How many moon letters are there?',['14','6','28'],'There are 14 moon letters and 14 sun letters.','']),
]
tj=[
t('Heavy letters','حُرُوفُ الِاسْتِعْلَاءِ','🐘',['How many letters are always heavy?',['7','3','14'],'خُصَّ ضَغْطٍ قِظْ helps us remember them.',''],['Which letter is always heavy?',['ص','س','ت'],'Saad is one of the seven heavy letters.',''],['Which letter is NOT heavy?',['س','ط','ق'],'Taa (ط) and qaaf are heavy. Seen is light.','']),
t('Ghunnah','الْغُنَّةُ','🐝',['Where does the ghunnah sound come from?',['The nose','The lips only','The teeth'],'Ghunnah hums from the nose.',''],['Which two letters have ghunnah when they have a shadda?',['ن and م','ب and ت','ر and ل'],'Noon and meem with shadda.',''],['How long do we hold it?',['2 counts','6 counts','No time'],'Two counts: one, two.','']),
t('Qalqalah','الْقَلْقَلَةُ','🏀',['What does the sound do in qalqalah?',['It bounces','It hums','It disappears'],'A small bounce when the letter has a sukoon.',''],['How many qalqalah letters are there?',['5','7','15'],'قُطْبُ جَدٍّ: qaaf, taa, baa, jeem, daal.',''],['Which one is a qalqalah letter?',['ب','س','م'],'Baa is one of the five letters.','']),
t('Izhar','الْإِظْهَارُ','💡',['What does izhar mean?',['To say it clearly','To hide it','To merge it'],'We say the noon clearly.',''],['Where do the izhar letters come from?',['The throat','The lips','The nose'],'Six throat letters: ء ه ع ح غ خ.',''],['How many letters does izhar have?',['6','1','15'],'ء ه ع ح غ خ.','']),
t('Idgham','الْإِدْغَامُ','🧲',['What does idgham mean?',['To merge','To bounce','To stop'],'The noon melts into the next letter.',''],['Which word helps us remember the idgham letters with ghunnah?',['يَنْمُو','قُطْبُ جَدٍّ','الْقَمَر'],'ي ن م و.',''],['Which two letters merge without ghunnah?',['ل and ر','ب and م','ن and م'],'With laam and raa there is no nose sound.','']),
t('Iqlab','الْإِقْلَابُ','🔄',['The noon changes into which letter?',['A hidden meem','A laam','A raa'],'The noon turns into a meem with ghunnah.',''],['Which letter causes iqlab?',['ب','ت','ل'],'Only one letter: baa.',''],['What small sign is the clue in the mushaf?',['A tiny meem','A tiny sun','A tiny alif'],'Look for the tiny meem above the letter.','']),
t('Ikhfa','الْإِخْفَاءُ','🫣',['What does ikhfa mean?',['To hide','To shout','To stretch'],'The noon is hidden, with a ghunnah.',''],['How many letters does ikhfa have?',['15','6','1'],'Fifteen letters.',''],['How long is the ghunnah in ikhfa?',['2 counts','4 counts','6 counts'],'Two counts.','']),
t('Meem sakinah rules','أَحْكَامُ الْمِيمِ السَّاكِنَةِ','👄',['Meem sakinah before ب is…',['Ikhfa shafawi','Izhar shafawi','Qalqalah'],'We hide the meem with a ghunnah.',''],['Meem sakinah before another م is…',['Idgham shafawi','Ikhfa shafawi','Iqlab'],'The two become one strong meem.',''],['“Shafawi” means…',['of the lips','of the nose','of the throat'],'Meem and baa come from the lips.','']),
t('Raa: heavy and light','الرَّاءُ','🏔️',['Raa with a fatha is…',['heavy','light','silent'],'Fatha or dhamma: heavy raa.','رَ'],['Raa with a kasra is…',['light','heavy','silent'],'Kasra: light raa.','رِ'],['Raa with a dhamma is…',['heavy','light','silent'],'Fatha or dhamma: heavy raa.','رُ']),
t('The laam in the name of Allah','لَامُ لَفْظِ الْجَلَالَةِ','🕌',['After a kasra, as in “Bismillah”, the laam is…',['light','heavy','silent'],'Kasra before it makes it light.','بِسْمِ اللَّهِ'],['After a fatha or a dhamma, the laam is…',['heavy','light','silent'],'Fatha or dhamma before it makes it heavy.',''],['How do we know which one to use?',['Look at the sound before the name','Look at the last letter','Count the letters'],'The sound just before the name tells us.','']),
t('Longer madd','الْمُدُودُ','🚂',['A madd letter then a hamza in the same word: how long?',['4 or 5 counts','1 count','2 counts'],'This is the connected madd.',''],['Which is the longest madd?',['Necessary madd, 6 counts','Natural madd, 2 counts','All are the same'],'The necessary madd is always six counts.',''],['The hamza is at the start of the next word. This madd is called…',['separated','connected','necessary'],'The hamza lives in the next word.','']),
]
S.append(dict(id='q',n='Noorani Qaida & Tajweed',ar='الْقَاعِدَةُ النُّورَانِيَّةُ وَالتَّجْوِيدُ',ic='🎯',c='#0e9fa8',c2='#08727a',l='#dcf6f7',v='practised this lesson',ch=[dict(t='Noorani Qaida',u=P+'noorani-qaida-and-tajweed-exercises',a=qa),dict(t='Tajweed rules',u=P+'tajweed-learning-program',a=tj)]))
# ---------- SURAHS ----------
def s(ti,ar,ic,*q): return dict(t=ti,ar='سُورَةُ '+ar,ic=ic,w=[],q=[list(x)+[''] if len(x)==3 else list(x) for x in q])
s1=[
s('Al-Fatihah','الْفَاتِحَةِ','🌅',('What does Al-Fatihah mean?',['The Opening','The Elephant','The Night'],'It opens the Qur’an.'),('What do we ask Allah for in this surah?',['To guide us to the straight path','To give us toys','To make it rain'],''),('How many ayahs does it have?',['7','3','20'],''),('When do we recite it?',['In every rak’ah of our prayer','Only on Eid','Only once a year'],'')),
s('An-Nas','النَّاسِ','👥',('What does An-Nas mean?',['Mankind (people)','The Star','The Sea'],''),('What do we ask Allah to protect us from?',['The whisperer (Shaytan)','The rain','Our friends'],''),('How many ayahs does it have?',['6','3','11'],'')),
s('Al-Falaq','الْفَلَقِ','🌄',('What does Al-Falaq mean?',['The daybreak','The mountain','The book'],''),('Whom do we ask for protection?',['The Lord of the daybreak: Allah','The sun','A king'],''),('The surah also asks for protection from the one who…',['envies','sleeps','smiles'],''),('How many ayahs does it have?',['5','8','19'],'')),
s('Al-Ikhlas','الْإِخْلَاصِ','☝️',('What is this surah about?',['Allah is One','The horses','The winter journey'],''),('Is anyone equal to Allah?',['No one','A strong king','The angels'],''),('This surah equals how much of the Qur’an?',['One third','One half','All of it'],'Bukhari 5013'),('How many ayahs does it have?',['4','7','11'],'')),
s('Al-Masad','الْمَسَدِ','🪢',('Who is this surah about?',['Abu Lahab','Prophet Nuh','Quraysh’s camels'],''),('Did his money help him?',['No','Yes','A little'],''),('What does Al-Masad mean?',['Palm fibre','The pen','The stars'],'It is a rope of twisted palm fibre.')),
s('An-Nasr','النَّصْرِ','🎉',('What does An-Nasr mean?',['The help (victory)','The night','The fig'],''),('What did the people do?',['They entered Islam in crowds','They ran away','They slept'],''),('What should we do when Allah helps us?',['Praise Him and ask His forgiveness','Show off','Forget'],''),('How many ayahs does it have?',['3','6','9'],'')),
s('Al-Kafirun','الْكَافِرُونَ','🛤️',('What does the last ayah say?',['For you is your religion, and for me is mine','Read in the name of your Lord','The earth will shake'],''),('Whom do Muslims worship?',['Only Allah','Statues','The moon'],''),('How many ayahs does it have?',['6','3','15'],'')),
s('Al-Kawthar','الْكَوْثَرِ','🏞️',('What is special about this surah?',['It is the shortest surah','It is the longest surah','It has no ayahs'],''),('What is Al-Kawthar?',['A river in Paradise','A mountain','A city'],'Allah gave it to the Prophet ﷺ.'),('What does Allah tell the Prophet ﷺ to do?',['Pray to his Lord and sacrifice','Travel far','Build a ship'],''),('How many ayahs does it have?',['3','5','8'],'')),
s("Al-Ma'un",'الْمَاعُونِ','🤲',('Who does the surah warn?',['The one who pushes the orphan away','The one who prays','The one who shares'],''),("What is al-ma'un?",['Small kindnesses, like lending things','A big house','A long road'],''),('Is it good to pray only to show off?',['No','Yes','Only on Friday'],''),('How many ayahs does it have?',['7','3','12'],'')),
s('Quraysh','قُرَيْشٍ','🐪',('What was Quraysh?',['A tribe in Makkah','A river','A fruit'],''),('In which two seasons did they travel?',['Winter and summer','Spring and autumn','Only winter'],''),('What did Allah give them?',['Food and safety','Gold ships','Wings'],''),('How many ayahs does it have?',['4','8','10'],'')),
s('Al-Fil','الْفِيلِ','🐘',('What does Al-Fil mean?',['The elephant','The ant','The bee'],''),('What did the army want to destroy?',['The Ka’bah','A market','A farm'],''),('What did Allah send against them?',['Birds','Snow','Lions'],''),('What did the birds throw?',['Stones of baked clay','Leaves','Water'],'')),
]
s2=[
s('Al-Humazah','الْهُمَزَةِ','🙊',('Who does the surah warn?',['People who mock others','People who help others','People who read'],''),('What did that person keep counting?',['His money','His books','His friends'],''),('Will money make a person live forever?',['No','Yes','Sometimes'],'')),
s("Al-'Asr",'الْعَصْرِ','⏳',('What does Allah swear by?',['Time','The fig','The pen'],''),('Which two things do believers remind each other of?',['Truth and patience','Money and food','Games and sleep'],''),('How many ayahs does it have?',['3','8','11'],''),('Who is not in loss?',['Those who believe and do good deeds','Those who are rich','Those who are fast'],'')),
s('At-Takathur','التَّكَاثُرِ','💰',('What keeps people busy in this surah?',['Wanting more and more','Praying','Helping'],''),('What will we be asked about?',['The blessings we enjoyed','Our height','Our favourite colour'],''),('How many ayahs does it have?',['8','3','30'],'')),
s("Al-Qari'ah",'الْقَارِعَةِ','⚖️',('What is this surah about?',['The Day of Judgement','A garden','A journey'],''),('What will people be like that day?',['Scattered moths','Tall trees','Sleeping cats'],''),('What will the mountains be like?',['Fluffy wool','Gold','Water'],'')),
s("Al-'Adiyat",'الْعَادِيَاتِ','🐎',('Which animals run in this surah?',['Horses','Fish','Birds'],''),('What do their hooves make?',['Sparks','Music','Rain'],''),('What do people often forget?',['To thank their Lord','To eat','To sleep'],'')),
s('Az-Zalzalah','الزَّلْزَلَةِ','🌍',('What does Az-Zalzalah mean?',['The earthquake','The forenoon','The night'],''),('If we do a tiny good deed, will we see it?',['Yes','No','Only big deeds count'],'Even the weight of an atom.'),('What will the earth do that day?',['Tell its news','Sleep','Turn into the sea'],''),('How many ayahs does it have?',['8','4','20'],'')),
s('Al-Bayyinah','الْبَيِّنَةِ','📜',('What does Al-Bayyinah mean?',['The clear proof','The bee','The horses'],''),('What did Allah command people to do?',['Worship Him sincerely, pray and give zakah','Collect gold','Travel in winter'],''),('Who are the best of creation?',['Those who believe and do good deeds','The strongest','The richest'],'')),
s('Al-Qadr','الْقَدْرِ','✨',('Laylat al-Qadr is better than…',['a thousand months','ten days','one year'],''),('What was sent down on this night?',['The Qur’an','Rain','Snow'],''),('Who comes down on this night?',['The angels','The birds','The stars'],''),('How many ayahs does it have?',['5','9','15'],'')),
s("Al-'Alaq",'الْعَلَقِ','🖊️',('What was the first word revealed to the Prophet ﷺ?',['Read!','Run!','Sleep!'],'اِقْرَأْ'),('Allah taught people by…',['the pen','the sword','the wind'],''),('What do we do at the end of this surah?',['A sujood (prostration)','A jump','Nothing'],'It has an ayah of sujood.')),
s('At-Tin','التِّينِ','🫒',('What does At-Tin mean?',['The fig','The apple','The date'],''),('Which other fruit is in the first ayah?',['The olive','The banana','The grape'],''),('How did Allah create people?',['In the best form','From gold','With wings'],'')),
s('Ash-Sharh','الشَّرْحِ','🌈',('What comes with hardship?',['Ease','More hardship','Nothing'],''),('How many times does the surah say it?',['Two times','Ten times','Never'],''),('How many ayahs does it have?',['8','3','12'],'')),
s('Ad-Duha','الضُّحَى','🌞',('What does Ad-Duha mean?',['The morning brightness','The night','The storm'],''),('Did Allah leave the Prophet ﷺ?',['No, never','Yes','For a year'],''),('How should we treat the orphan?',['With kindness','Shout at him','Ignore him'],''),('What should we do with Allah’s blessings?',['Speak about them and be thankful','Hide them','Forget them'],'')),
]
S.append(dict(id='s',n='Surah Stories',ar='قِصَصُ السُّوَرِ',ic='📗',c='#4a9a2c',c2='#2f6e18',l='#e8f7de',v='read the explanation of this surah',ch=[dict(t='Al-Fatihah, and An-Nas to Al-Fil',u=P+'surah-stories-and-explanation',a=s1),dict(t='Al-Humazah to Ad-Duha',u=P+'surah-stories-and-explanation',a=s2)]))
# ---------- ISLAMIC WORLDS ----------
js=open(B+'islamicworlds/index.html').read()
i=js.index('const W=[');j=js.index('\n];',i) if '\n];' in js[i:i+90000] else js.index(']}]}];',i)+4
open('iw.js','w').write(js[i:j+3]+';console.log(JSON.stringify(W.map(w=>({n:w.n,ic:w.ic,t:w.t,ar:w.ar,q:w.q}))))')
IW=json.loads(subprocess.check_output(['node','iw.js']))
I=[dict(t=x['n']+': '+x['t'],ar=x['ar'],ic=x['ic'],w=[],q=[[q[0],q[1],q[2],q[4] if len(q)>4 else ''] for q in x['q']]) for x in IW]
S.append(dict(id='i',n='Islamic Worlds',ar='عَوَالِمُ الْإِسْلَامِ',ic='🕌',c='#d59a12',c2='#a06f00',l='#fff4d6',v='finished this world',ch=[dict(t=z,u=P+'islamicworldswithadam',a=I[m*5:m*5+5]) for m,z in enumerate(['My Faith and Worship','Qur’an, Ramadan and Hajj','Prophets, Manners and Du’as'])]))
tot=0
for x in S:
    n=0
    for c in x['ch']:
        for a in c['a']:
            n+=1;a['k']=x['id']+str(n)
            a['q']=[(q+[''])[:4] if len(q)<4 else q for q in a['q']]
            for q in a['q']: assert len(q[1])>=2 and len(set(q[1]))==len(q[1]),(a['t'],q)
            pool=len(a['q'])+len(a.get('d',[]))+len(a.get('w',[]))+(3 if a.get('lt') else 0)
            assert pool>=3,(a['t'],pool)
    tot+=n;print(x['n'],n,[len(c['a']) for c in x['ch']])
print(tot)
open(B+'notebook/data.js','w').write('window.NB='+json.dumps(S,ensure_ascii=False,separators=(',',':'))+';')
