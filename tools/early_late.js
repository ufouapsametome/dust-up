/* node early_late.js <out folder> 4,7,40      (9.4) every panel of a gag twice, soon after it begins and just before it ends, with its caption and balloons as a phone shows them: sheet_04.jpg and so on, and every picture by itself.
   For seeing whether a camera move leaves anything out, or a balloon ends up on a face. The clock of the page is stopped, or the late picture would be the early one of the next panel. */
const T=__dirname + '/';const {open}=require(T+'pw.js'),fs=require('fs'),{execFileSync}=require('child_process');
(async()=>{const [,,dir,which]=process.argv;fs.mkdirSync(dir,{recursive:true});const {browser,page,errs}=await open({dpr:1,gags:1,args:['--allow-file-access-from-files']});await page.waitForTimeout(500);await page.evaluate(()=>{window.requestAnimationFrame=()=>0;});await page.waitForTimeout(100);
for(const n of which.split(',')){const id='mac_'+n.padStart(2,'0');const cnt=await page.evaluate(id=>Macabre.story(id).panels.length,id);const fsn=[];
for(let i=0;i<cnt;i++){const r=await page.evaluate(async([id,i])=>{if(Macabre.current!==id){Macabre.stop();Macabre.play(id);}const out=[];const c=document.createElement('canvas');c.width=1201;c.height=541;const g=c.getContext('2d');const p=Macabre.story(id).panels[i],L=Macabre.long(p);for(const t of [Math.min(.9,L*.2),L-.15]){Macabre.panel=i;Macabre.time=t;for(let k=0;k<14;k++){Macabre.draw(g,1201,541,1.31,[24,24]);await new Promise(r=>setTimeout(r,25));}Macabre.time=t;Macabre.draw(g,1201,541,1.31,[24,24]);out.push(c.toDataURL('image/jpeg',.9));}return out;},[id,i]);
r.forEach((d,k)=>{const f=`${dir}/${id}_${i+1}${'ab'[k]}.jpg`;fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));fsn.push(f);});}
execFileSync('python3',['-I','-c',`
import sys
from PIL import Image,ImageDraw
out=sys.argv[1];fs=sys.argv[2:];w=590;h=266
rows=(len(fs)+3)//4
o=Image.new('RGB',(w*4,h*rows),(90,20,90));d=ImageDraw.Draw(o)
for i,f in enumerate(fs):
    m=Image.open(f).resize((w-4,h-4),Image.LANCZOS);x=(i%4)*w;y=(i//4)*h;o.paste(m,(x+2,y+2));d.rectangle([x+2,y+2,x+34,y+16],fill=(0,0,0));d.text((x+5,y+3),f.split('_')[-1][:-4],fill=(255,255,0))
o.save(out,quality=88)`,`${dir}/sheet_${n.padStart(2,'0')}.jpg`,...fsn]);}
console.log('errs',errs.slice(0,3));await browser.close();})().catch(e=>{console.log(e.stack);process.exit(1)});
