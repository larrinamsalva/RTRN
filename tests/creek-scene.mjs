import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
const html=await readFile(new URL('../index.html',import.meta.url));
const image=await readFile(new URL('../creekside-conversation.jpg',import.meta.url));
const server=createServer((req,res)=>{
  if(req.url==='/creekside-conversation.jpg'){
    res.writeHead(200,{'Content-Type':'image/jpeg'});res.end(image);return;
  }
  if(req.url!=='/') { res.writeHead(404);res.end();return; }
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.RTRN_CHROMIUM_PATH||undefined,
  args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const opened=async locator=>{
  if(!await locator.evaluate(el=>el.open))await locator.locator(':scope > summary').click();
};
async function choose(p, id, mobile){
  await opened(p.locator('#sceneFold'));
  const button=p.locator('#sceneList [data-scene="'+id+'"]');
  await opened(button.locator('xpath=ancestor::details[contains(@class,"scene-category")]'));
  if(mobile)await button.tap();else await button.click();
}
function placement(p){
  return p.evaluate(()=>{
    const stage=document.getElementById('stage').getBoundingClientRect();
    const rel=node=>{const r=node.getBoundingClientRect();return {
      left:(r.left-stage.left)/stage.width*100,right:(r.right-stage.left)/stage.width*100,
      top:(r.top-stage.top)/stage.height*100,bottom:(r.bottom-stage.top)/stage.height*100}};
    return {host:rel(document.getElementById('cameraBox')),guest:rel(document.getElementById('rtrnSecondBox')),
      signs:[...document.querySelectorAll('#framePortraits [data-frame-id^="creek-sign-"]')].map(rel),
      overflow:document.documentElement.scrollWidth>innerWidth+1};
  });
}
function readyPhotos(p){
  return p.waitForFunction(()=>{
    const pictures=[...document.querySelectorAll('#framePortraits [data-frame-id^="creek-sign-"] img')];
    return pictures.length===2&&pictures.every(img=>img.complete&&img.naturalWidth>0);
  });
}
try {
  for(const [viewport,mobile] of [[{width:1280,height:900},false],[{width:390,height:844},true]]){
    const ctx=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce',acceptDownloads:true});
    const page=await ctx.newPage(), errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(url);
    await choose(page,'creek',mobile);
    await page.waitForFunction(()=>{const img=document.getElementById('stageBackgroundImage');return img.complete&&img.naturalWidth>=1200&&img.src.endsWith('creekside-conversation.jpg')});
    assert.match(await page.locator('#sceneStatus').textContent(),/Creekside Conversation/);
    assert(await page.locator('#cameraBox').isVisible());
    assert(await page.locator('#rtrnSecondBox').isVisible());
    const initial=await placement(page);
    assert(initial.host.right<initial.guest.left);
    for(const seat of [initial.host,initial.guest]){
      assert(Math.abs(seat.top-34.5)<.75,'Both video boxes should start slightly higher: '+JSON.stringify(seat));
      assert(seat.bottom>65&&seat.bottom<69,'The video box should end on its boulder: '+JSON.stringify(seat));
    }
    assert(Math.abs((initial.host.left+initial.host.right)/2-23.6)<1&&Math.abs((initial.guest.left+initial.guest.right)/2-75.3)<1,'Camera boxes should sit over separate boulders');
    assert(!initial.overflow);
    await page.locator('#rtrnSoloQuick').click();
    assert(await page.locator('#rtrnSecondBox').isHidden());
    await page.locator('#rtrnDuoQuick').click();
    assert(await page.locator('#rtrnSecondBox').isVisible());
    await page.locator('#rtrnPhotoTab').click();
    await opened(page.locator('#wallFramesFold'));
    for(const [side,color] of [['Left','#f015d0'],['Right','#14e510']]){
      const base64=await page.evaluate(color=>{
        const c=document.createElement('canvas');c.width=64;c.height=45;
        const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,64,45);
        return c.toDataURL().split(',')[1];
      },color);
      await page.getByLabel('Upload '+side+' creek trail sign',{exact:true})
        .setInputFiles({name:side+' Test.png',mimeType:'image/png',buffer:Buffer.from(base64,'base64')});
    }
    await readyPhotos(page);
    const result=await placement(page);
    const overlap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
    assert.equal(result.signs.length,2);
    assert(result.signs.every(sign=>!overlap(sign,result.host)&&!overlap(sign,result.guest)));
    await page.reload();
    await readyPhotos(page);
    assert(await page.locator('#rtrnSecondBox').isVisible());
    if(mobile){
      await page.setViewportSize({width:844,height:390});
      const landscape=await placement(page);
      assert(!landscape.overflow&&landscape.host.right<landscape.guest.left);
      assert(landscape.signs.every(sign=>!overlap(sign,landscape.host)&&!overlap(sign,landscape.guest)));
    }else{
      // Record the composite without requiring a physical camera. The
      // brightly colored test uploads must appear on their own signs.
      await page.locator('#rtrnRecordQuick').click();
      await page.locator('#rtrnStopRecordQuick').waitFor({state:'visible'});
      await page.waitForTimeout(850);
      await page.locator('#rtrnStopRecordQuick').click();
      await page.waitForFunction(()=>document.getElementById('rtrnVideoDownload')?.href.startsWith('blob:'));
      const pixels=await page.evaluate(async signs=>{
        const video=document.createElement('video');
        video.muted=true;video.preload='auto';
        await new Promise((resolve,reject)=>{
          video.onloadeddata=resolve;video.onerror=()=>reject(Error('Recording is not playable'));
          video.src=document.getElementById('rtrnVideoDownload').href;
        });
        const c=document.createElement('canvas');c.width=video.videoWidth;c.height=video.videoHeight;
        const cx=c.getContext('2d');cx.drawImage(video,0,0);
        return signs.map(s=>Array.from(cx.getImageData(
          Math.round((s.left+s.right)*c.width/200),Math.round((s.top+s.bottom)*c.height/200),1,1).data));
      },result.signs);
      assert(pixels[0][0]>165&&pixels[0][1]<90&&pixels[0][2]>135,'Left sign missing from recording: '+pixels[0]);
      assert(pixels[1][0]<90&&pixels[1][1]>155&&pixels[1][2]<95,'Right sign missing from recording: '+pixels[1]);
    }
    await choose(page,'original-podcast',mobile);
    assert.equal(await page.locator('#framePortraits [data-frame-id^="creek-sign-"]').count(),0);
    assert.deepEqual(errors,[]);
    await ctx.close();
    console.log((mobile?'Phone portrait and landscape':'Desktop and saved video')+' passed creek seat and photo checks.');
  }
}finally{
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
