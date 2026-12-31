import cv2,numpy as np,json
V='/mnt/user-data/uploads/b003fdfb-1000069983.mp4'
c=cv2.VideoCapture(V);F=[]
while 1:
    ok,f=c.read()
    if not ok:break
    if f.shape[1]>f.shape[0]: f=cv2.rotate(f,cv2.ROTATE_90_CLOCKWISE)
    F.append(f)
print(len(F),F[0].shape)
ref=F[-1];orb=cv2.SIFT_create(3000);g=lambda f:cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)
kr,dr=orb.detectAndCompute(g(ref),None);bf=cv2.BFMatcher()
def H(f):
    k,d=orb.detectAndCompute(g(f),None);m=[a for a,b in bf.knnMatch(d,dr,k=2) if a.distance<.7*b.distance]
    return cv2.findHomography(np.float32([k[a.queryIdx].pt for a in m]),np.float32([kr[a.trainIdx].pt for a in m]),cv2.RANSAC,3)[0]
acc=np.zeros(ref.shape,np.float64);n=0
for f in F[-60::3]:
    acc+=cv2.warpPerspective(f,H(f),(1080,1920),borderMode=cv2.BORDER_REPLICATE);n+=1
still=(acc/n).clip(0,255).astype(np.uint8)
paper=np.median(still[1050:1140,300:800].reshape(-1,3),axis=0);print('paper',paper)
gain=np.array([238,244,250])/paper
def grade(f):
    x=(f.astype(np.float32)*gain)
    x=255*np.clip(x/255,0,1.25)
    x=np.where(x>225,225+ (x-225)*.45,x)
    x=(x-128)*1.08+128; x=np.clip(x,0,255)
    h=cv2.cvtColor(x.astype(np.uint8),cv2.COLOR_BGR2HSV).astype(np.float32);h[...,1]=np.clip(h[...,1]*1.45,0,255)
    return cv2.cvtColor(h.astype(np.uint8),cv2.COLOR_HSV2BGR)
s=grade(still);b=cv2.GaussianBlur(s,(0,0),2);s=cv2.addWeighted(s,1.6,b,-.6,0)
cv2.imwrite('p/still.jpg',s,[1,95])
for i,f in enumerate(F): cv2.imwrite(f'p/clip/{i:03d}.jpg',grade(cv2.warpPerspective(f,H(f),(1080,1920),borderMode=cv2.BORDER_REPLICATE)),[1,90])
B={'l1':[130,505,765,655],'l2':[120,675,775,765],'l3':[130,770,835,850],'l4':[140,875,880,950],'l5':[145,975,435,1045],'dont':[280,1150,810,1262],'help':[150,1310,890,1412],'sig':[75,1435,850,1570]}
M=H(F[90]);o={}
for k,(a,b_,c_,d) in B.items():
    p=cv2.perspectiveTransform(np.float32([[[a,b_]],[[c_,b_]],[[c_,d]],[[a,d]]]),M).reshape(-1,2);o[k]=p.round(1).tolist()
json.dump({'boxes':o,'n':len(F)},open('p/note.json','w'));t=s.copy()
for p in o.values(): cv2.polylines(t,[np.int32(p)],True,(0,140,255),3)
cv2.imwrite('chk.jpg',cv2.resize(np.hstack([t,grade(F[20])]),None,fx=.6,fy=.6))
