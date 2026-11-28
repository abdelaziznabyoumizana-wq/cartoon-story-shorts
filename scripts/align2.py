import sys, re, json, subprocess, numpy as np
mp3, txt = sys.argv[1], sys.argv[2]
sents = [x.strip() for x in re.split(r'(?<=[.!?])\s+|\n+', open(txt).read()) if x.strip()]
sr = 16000
raw = subprocess.run(['ffmpeg','-v','error','-i',mp3,'-f','s16le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout
a = np.frombuffer(raw, np.int16).astype(float)/32768
hop = 160; fr = len(a)//hop
e = np.array([np.sqrt(np.mean(a[i*hop:(i+1)*hop]**2)+1e-12) for i in range(fr)])
db = 20*np.log10(e+1e-9); thr = np.percentile(db,90)-32
sil = db < thr
# runs of silence >= 70 ms
cands=[]; i=0
while i<fr:
    if sil[i]:
        j=i
        while j<fr and sil[j]: j+=1
        if (j-i)*hop/sr >= 0.07: cands.append(((i)*hop/sr,(j)*hop/sr))
        i=j
    else: i+=1
dur = len(a)/sr
first = next((k for k in range(fr) if not sil[k]),0)*hop/sr
last = (fr - next((k for k in range(fr) if not sil[fr-1-k]),0))*hop/sr
# expected boundaries proportional to syllable-ish weight
w = np.array([len(re.sub(r'[^a-zA-Z0-9]','',s))+6 for s in sents],float)
exp = first + np.cumsum(w)[:-1]/w.sum()*(last-first)
C = len(cands); n = len(sents)-1
# DP: choose increasing candidate index for each boundary
INF=1e18
cost = np.full((n,C),INF); back=np.zeros((n,C),int)
mid = np.array([(s+e_)/2 for s,e_ in cands]); length=np.array([e_-s for s,e_ in cands])
def c(k,j): return (mid[j]-exp[k])**2/4.0 - 0.6*min(length[j],0.6)
for j in range(C): cost[0,j]=c(0,j)
for k in range(1,n):
    best=INF;bj=-1
    for j in range(C):
        if j>0 and cost[k-1,j-1]<best: best=cost[k-1,j-1]; bj=j-1
        if bj>=0: cost[k,j]=best+c(k,j); back[k,j]=bj
j=int(np.argmin(cost[n-1])); path=[j]
for k in range(n-1,0,-1): j=back[k,j]; path.append(j)
path=path[::-1]
out=[]; st=first
for k,s in enumerate(sents):
    if k<n: en=cands[path[k]][0]; nx=cands[path[k]][1]
    else: en=last; nx=last
    out.append({'text':s,'start':round(st,3),'end':round(en,3)}); st=nx
json.dump(out,sys.stdout,indent=0)
