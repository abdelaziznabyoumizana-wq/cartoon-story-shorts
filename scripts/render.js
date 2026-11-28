const {chromium}=require('playwright-core');
const [,,outdir,fps,dur,only,port]=process.argv;
(async()=>{const b=await chromium.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{channel:'chrome'}),args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CON',m.text())});
await p.goto(`http://localhost:${port||8766}/scene.html`);await p.waitForFunction(()=>window.ready,{timeout:60000});await p.waitForTimeout(800);
const N=Math.round(+fps*+dur);const fr=only&&only!=='all'?only.split(',').map(Number):[...Array(N).keys()];
for(const i of fr){await p.evaluate(t=>render(t),i/ +fps);await p.screenshot({path:`${outdir}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close();})();
