/* node botsheet.js <out.png> "sweeper:SWEEPER,mini:MINI BOT"      (handoff 12) the same for robots, with the arm and glove they have in the gags. */
const fs=require('fs'),T=__dirname + '/';const {open}=require(T+'pw.js'),S=require(T+'saves.js');
const src=fs.readFileSync(T+'refsheet.js','utf8');const a=src.indexOf('const finer = '),b=src.indexOf('(async',a);const finer=eval('('+src.slice(a+14,b).trim().replace(/;\s*$/,'')+')');
(async()=>{const list=process.argv[3].split(',').map(x=>x.split(':'));
const {browser,page,errs}=await open({w:1200,h:800,dpr:1,save:S.met(),init:finer});await page.waitForTimeout(600);
const url=await page.evaluate(list=>{const F=['idle','eek','ouch'],cw=800,ch=780,c=document.createElement('canvas');c.width=2400;c.height=ch*list.length+430;const q=c.getContext('2d');for(let i=0;i<4;i++)Art.tidy();window.__F=5;q.fillStyle='#ece4d6';q.fillRect(0,0,c.width,c.height);
const tag=(t,x,y)=>{q.fillStyle='#2b1a33';q.font='700 44px system-ui, sans-serif';q.textAlign='center';q.fillText(t,x,y);};
list.forEach(([k,n],j)=>{const b=Sim.BOT[k],s=Math.min(560/b.w,400/b.h);F.forEach((f,i)=>{const sp=Art.robot(k,f,b.w,b.h);q.drawImage(sp.c,cw*(i+.5)-sp.w/2*s,ch*j+640-b.h*s/2-sp.h/2*s,sp.w*s,sp.h*s);});tag(n,1200,ch*j+735);});
const sp=Art.arm(),s=520;q.drawImage(sp.c,1200-sp.w/2*s,ch*list.length+190-sp.h/2*s,sp.w*s,sp.h*s);tag('EVERY ROBOT HAS TWO ARMS LIKE THIS',1200,ch*list.length+390);
window.__F=1;return c.toDataURL('image/png');},list);
fs.writeFileSync(process.argv[2],Buffer.from(url.split(',')[1],'base64'));console.log('errs',[...new Set(errs)].slice(0,3));await browser.close();})().catch(e=>{console.log(e.stack);process.exit(1)});
