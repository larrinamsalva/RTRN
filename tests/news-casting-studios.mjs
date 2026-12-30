import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

// Measured rear edge of each original news desk image, as a percentage of
// the program canvas. Both large solo and two-anchor modes meet the tabletop.
const sets=[
  ['news-backwoods',57],
  ['news-classy-evening',58.7],
  ['news-breaking',55.6],
  ['news-morning',55.7],
  ['news-retro',59.7],
];
const html=await readFile(new URL('../index.html',import.meta.url));
const assets=new Map(await Promise.all(sets.map(async ([id])=>['/'+id+'.jpg',await readFile(new URL('../'+id+'.jpg',import.meta.url))])));
const server=createServer((req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  if(assets.has(path)){res.writeHead(200,{'Content-Type':'image/jpeg'});res.end(assets.get(path));return;}
  if(path==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);return;}
  res.writeHead(404);res.end();
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({executablePath:process.env.RTRN_CHROMIUM_PATH||undefined,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const url='http://127.0.0.1:'+server.address().port;
try{
  for(const [viewport,mobile] of [[{width:1280,height:900},false],[{width:390,height:844},true]]){
    const context=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
    const page=await context.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(url);
    const fold=page.locator('#sceneFold');
    if(!await fold.evaluate(el=>el.open))await fold.locator(':scope > summary').click();
    const category=page.locator('#sceneList .scene-category[data-category="News Casting Studios"]');
    const picker=page.locator('#rtrnSeatQuick');
    const geometry=()=>page.evaluate(()=>{
      const stage=document.getElementById('stage').getBoundingClientRect();
      return ['cameraBox','rtrnSecondBox'].map(id=>{
        const box=document.getElementById(id),r=box.getBoundingClientRect();
        return {x:(r.left-stage.left)/stage.width*100,w:r.width/stage.width*100,
          y:(r.top-stage.top)/stage.height*100,h:r.height/stage.height*100,
          bottom:(r.bottom-stage.top)/stage.height*100,visible:!box.hidden&&r.width>0&&r.height>0};
      });
    });
    for(const [id,deskEdge] of sets){
      if(!await category.evaluate(el=>el.open))await category.locator(':scope > summary').click();
      await category.locator('[data-scene="'+id+'"]').click();
      await page.waitForFunction(id=>{const img=document.getElementById('stageBackgroundImage');return img.complete&&img.naturalWidth===1280&&img.src.endsWith(id+'.jpg')},id);
      assert.deepEqual(await picker.evaluate(el=>[...el.options].filter(o=>!o.disabled).map(o=>o.value)),['1','2'],id+' supports exactly one or two anchors');
      await picker.selectOption('1');
      await page.waitForFunction(()=>document.getElementById('rtrnSecondBox').hidden);
      const [solo,hidden]=await geometry();
      assert(solo.visible&&!hidden.visible,id+' shows one anchor in Solo');
      assert(Math.abs(solo.x+solo.w/2-50)<1&&solo.w>=40,id+' has a centered large Solo box');
      assert(Math.abs(solo.bottom-deskEdge)<1.2,id+' Solo meets the tabletop: '+JSON.stringify(solo));
      await picker.selectOption('2');
      await page.waitForFunction(()=>!document.getElementById('rtrnSecondBox').hidden);
      const [host,guest]=await geometry();
      assert(host.visible&&guest.visible&&host.x+host.w<guest.x,id+' has separate anchors');
      assert(host.w>=27&&guest.w>=27&&host.w<solo.w&&guest.w<solo.w,id+' provides roomy two-anchor boxes');
      assert(Math.abs(host.bottom-deskEdge)<1.2&&Math.abs(guest.bottom-deskEdge)<1.2,id+' both anchors meet the tabletop');
      await picker.selectOption('1');
      const [again]=await geometry();
      assert(Math.abs(again.x-solo.x)<1&&Math.abs(again.w-solo.w)<1,id+' restores Solo placement after switching');
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' has no horizontal overflow');
    }
    assert.deepEqual(errors,[],'News layouts have no browser exceptions');
    await context.close();
    console.log('Five news desk layouts passed for '+(mobile?'phone':'desktop')+' (Solo and Two anchors).');
  }
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
