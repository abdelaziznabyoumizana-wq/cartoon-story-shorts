import numpy as np, wave
sr=48000;T=19.3;N=int(sr*T);t=np.arange(N)/sr;R=np.random.RandomState(5)
def wr(n,x):
    x=np.clip(x,-1,1);st=np.stack([x,x],1);w=wave.open(n,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((st*32767).astype('<i2').tobytes());w.close()
def add(b,x,at,g=1):
    i=int(at*sr);n=min(len(x),len(b)-i)
    if n>0:b[i:i+n]+=x[:n]*g
nt=lambda m:440*2**((m-69)/12)
def pluck(f,d=.35,a=1):
    n=int(d*sr);tt=np.arange(n)/sr;return a*(np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*2*f*tt)+.15*np.sin(2*np.pi*3*f*tt))*np.exp(-tt*9)*(1-np.exp(-tt*400))
def marimba(f,a=1):
    n=int(.5*sr);tt=np.arange(n)/sr;return a*(np.sin(2*np.pi*f*tt)+.25*np.sin(2*np.pi*4*f*tt)*np.exp(-tt*30))*np.exp(-tt*7)
mus=np.zeros(N);bpm=120;beat=60/bpm
# quirky light groove (C major), darker after 5.75
prog=[[48,52,55],[53,57,60],[55,59,62],[48,52,55]]
dark=[[45,48,52],[41,45,48],[43,47,50],[45,48,52]]
k=0;tb=0
while tb<T:
    ch=(prog if tb<5.75 else dark)[(k//8)%4]
    if k%2==0:add(mus,pluck(nt(ch[0]-12),.4,.5),tb)
    add(mus,marimba(nt(ch[(k*2)%3]+12),.22 if k%2 else .3),tb+ (0.02 if k%2 else 0))
    if k%4==2:add(mus,pluck(nt(ch[2]),.3,.25),tb)
    k+=1;tb+=beat/2
# soft kick/snap
for b in np.arange(0,T,beat):
    n=int(.15*sr);tt=np.arange(n)/sr;add(mus,np.sin(2*np.pi*(60+60*np.exp(-tt*40))*tt)*np.exp(-tt*20)*.35,b)
for b in np.arange(beat,T,beat*2):
    n=int(.08*sr);tt=np.arange(n)/sr;add(mus,R.randn(n)*np.exp(-tt*60)*.12,b)
sfx=np.zeros(N)
def tink(g=1):
    n=int(.5*sr);tt=np.arange(n)/sr;return g*(sum(a*np.sin(2*np.pi*f*tt)*np.exp(-tt*d) for f,a,d in [(2200,1,14),(3300,.5,18),(5100,.3,25)])*.4+R.randn(n)*np.exp(-tt*80)*.3)
# hero hammering (arm sin(t*6) peaks): taps every ~1.05s
for h in [0.55,1.6,2.65,3.7]:add(sfx,tink(.45),h)
def whoosh(d=.45,g=.5):
    n=int(d*sr);tt=np.arange(n)/sr;x=np.convolve(R.randn(n),np.ones(30)/30,'same');return g*x*np.sin(np.pi*tt/d)**2
for c in [3.95,5.75,8.0,12.3,15.75,16.85]:add(sfx,whoosh(),c-.22)
# crowd laughter: bursts of formant-ish 'ha'
for i in range(14):
    st=4.1+R.rand()*1.5;f0=160+R.rand()*120;n=int(.18*sr);tt=np.arange(n)/sr
    v=sum(np.sin(2*np.pi*f0*h*tt)/h for h in range(1,8))*np.exp(-((tt-.07)/.05)**2)
    for j in range(3):add(sfx,v*.06,st+j*.17)
# rain + thunder 8.0-12.3
i0,i1=int(8.0*sr),int(12.3*sr);sfx[i0:i1]+=np.convolve(R.randn(i1-i0),np.ones(6)/6,'same')*.12*np.clip((t[i0:i1]-8)/.3,0,1)*np.clip((12.3-t[i0:i1])/.3,0,1)
for th in [9.1,11.0]:
    n=int(1.6*sr);tt=np.arange(n)/sr;x=np.convolve(R.randn(n),np.ones(200)/200,'same')*8;add(sfx,x*np.exp(-tt*2.5)*(1-np.exp(-tt*30))*.9+R.randn(n)*np.exp(-tt*25)*.4,th)
# church bell dongs on swing extremes (lt*5 => every 0.628s)
def bell(g=1,f=220):
    n=int(2.5*sr);tt=np.arange(n)/sr;return g*sum(a*np.sin(2*np.pi*f*r*tt)*np.exp(-tt*d) for r,a,d in [(1,1,1.2),(2.0,.6,1.8),(2.4,.5,2.4),(3.0,.35,3),(4.2,.25,4)])*(1-np.exp(-tt*300))
for k in range(7):add(sfx,bell(.22),8.0+.314+k*.628)
add(sfx,bell(.35,196),12.4);add(sfx,bell(.5,196),14.5)
# sting at "heretical rod"
for i,m in enumerate([62,61,60]):add(sfx,pluck(nt(m),.4,.3),16.98+i*.16)
mus*=np.clip((19.3-t)/.4,0,1)
wr('music.wav',mus/np.abs(mus).max()*.6);wr('sfx.wav',sfx/np.abs(sfx).max()*.8);print('ok')
