import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
export async function checkTwoSeatScene(spec) {
  const signSelector='#framePortraits [data-frame-id^="'+spec.signPrefix+'"]';
  const bottomAt=i=>Array.isArray(spec.bottom[0])?spec.bottom[i]:spec.bottom;
  const topAt=i=>Array.isArray(spec.top)?spec.top[i]:spec.top;
  const seatIds=spec.seatIds??["cameraBox","rtrnSecondBox"];
  const uploads=spec.uploads??[
    {label:'Left '+spec.signName,color:'#f015d0',rgb:[240,21,208]},
    {label:'Right '+spec.signName,color:'#14e510',rgb:[20,229,16]}
  ];
  const html=await readFile(new URL('../index.html',import.meta.url));
  const image=await readFile(new URL('../'+spec.asset,import.meta.url));
  const server=createServer((req,res)=>{
    if(req.url==='/'+spec.asset){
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
    return p.evaluate(({signSelector,seatIds})=>{
      const stage=document.getElementById('stage').getBoundingClientRect();
      const rel=node=>{const r=node.getBoundingClientRect();return {
        left:(r.left-stage.left)/stage.width*100,right:(r.right-stage.left)/stage.width*100,
        top:(r.top-stage.top)/stage.height*100,bottom:(r.bottom-stage.top)/stage.height*100}};
      return {seats:seatIds.map(id=>rel(document.getElementById(id))),
        signs:[...document.querySelectorAll(signSelector)].map(rel),
        banner:rel(document.getElementById("lowerThird")),brand:rel(document.getElementById("networkMark")),overflow:document.documentElement.scrollWidth>innerWidth+1};
    },{signSelector,seatIds});
  }
  function readyPhotos(p){
    return p.waitForFunction(({signSelector,count})=>{
      const pictures=[...document.querySelectorAll(signSelector+' img')];
      return pictures.length===count&&pictures.every(img=>img.complete&&img.naturalWidth>0);
    },{signSelector,count:uploads.length});
  }
  try {
    for(const [viewport,mobile] of [[{width:1280,height:900},false],[{width:390,height:844},true]]){
      const ctx=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce',acceptDownloads:true});
      const page=await ctx.newPage(), errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(url);
      await choose(page,spec.id,mobile);
      await page.waitForFunction(asset=>{const img=document.getElementById('stageBackgroundImage');return img.complete&&img.naturalWidth>=1200&&img.src.endsWith(asset)},spec.asset);
      assert((await page.locator('#sceneStatus').textContent()).includes(spec.title));
      const checkSeats=async (group=true)=>{
        for(const [i,id] of seatIds.entries())assert.equal(await page.locator('#'+id).isVisible(),i===0||group,id);
        if(seatIds.length===4)assert(await page.locator('#rtrnSeatPlaceholder5').isHidden());
      };
      await checkSeats();
      if(seatIds.length===4)assert.equal(await page.locator('#rtrnSeatQuick').inputValue(),'4');
      const initial=await placement(page);
      const separate=seats=>seats.every((seat,i)=>i===0||seats[i-1].right<seat.left);
      assert(separate(initial.seats));
      if(spec.minSeatWidth)assert(initial.seats.every(seat=>seat.right-seat.left>=spec.minSeatWidth));
      for(const [i,seat] of initial.seats.entries()){
        const [min,max]=bottomAt(i);
        assert(Math.abs(seat.top-topAt(i))<.75,'Video box top differed from the authored placement: '+JSON.stringify(seat));
        assert(seat.bottom>min&&seat.bottom<max,'The video box bottom should reach its seat: '+JSON.stringify(seat));
      }
      assert(initial.seats.every((seat,i)=>Math.abs((seat.left+seat.right)/2-spec.centers[i])<1),
        'Camera boxes should sit over separate seats');
      assert(!initial.overflow);
      if(spec.tableClearance)assert(initial.banner.right<spec.tableClearance);
      if(!mobile&&spec.imagePreview)await page.locator('#stage').screenshot({path:spec.imagePreview});
      await page.locator('#rtrnSeatQuick').selectOption('1');
      await checkSeats(false);
      await page.locator('#rtrnSeatQuick').selectOption(String(seatIds.length));
      await checkSeats();
      await page.locator('#rtrnPhotoTab').click();
      await opened(page.locator('#wallFramesFold'));
      for(const {label,color} of uploads){
        const base64=await page.evaluate(color=>{
          const c=document.createElement('canvas');c.width=64;c.height=45;
          const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,64,45);
          return c.toDataURL().split(',')[1];
        },color);
        await page.getByLabel('Upload '+label,{exact:true})
          .setInputFiles({name:label+' Test.png',mimeType:'image/png',buffer:Buffer.from(base64,'base64')});
      }
      await readyPhotos(page);
      const result=await placement(page);
      const overlap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
      assert.equal(result.signs.length,uploads.length);
      if(spec.brandClearance)assert(result.signs.every(sign=>!overlap(sign,result.brand)));
      if(spec.maxPhotoWidth)assert(result.signs.every(sign=>sign.right-sign.left<=spec.maxPhotoWidth));
      assert(result.signs.every(sign=>result.seats.every(seat=>!overlap(sign,seat))));
      await page.reload();
      await readyPhotos(page);
      await checkSeats();
      if(mobile){
        for(const [width,height] of spec.checkSeatAcrossSizes ? [[320,640],[390,844],[412,915],[844,390]] : [[844,390]]){
          await page.setViewportSize({width,height});
          if(spec.checkSeatAcrossSizes)await page.waitForFunction(({ranges,seatIds})=>{
            const stage=document.getElementById('stage').getBoundingClientRect();
            return seatIds.every((id,i)=>{
              const [min,max]=ranges[i];
              const box=document.getElementById(id).getBoundingClientRect();
              const bottom=(box.bottom-stage.top)/stage.height*100;
              return bottom>min&&bottom<max;
            });
          },{ranges:seatIds.map((_,i)=>bottomAt(i)),seatIds},{timeout:5000});
          const layout=await placement(page);
          assert(!layout.overflow&&separate(layout.seats));
          if(spec.tableClearance)assert(layout.banner.right<spec.tableClearance);
          if(spec.brandClearance)assert(layout.signs.every(sign=>!overlap(sign,layout.brand)));
          assert(layout.signs.every(sign=>layout.seats.every(seat=>!overlap(sign,seat))));
        }
      }else{
        // Record the composite without requiring a physical camera. The
        // brightly colored test uploads must appear on their own signs.
        await page.locator('#rtrnRecordQuick').click();
        await page.waitForFunction(()=>!document.getElementById('rtrnStopRecordQuick').disabled,null,{timeout:15000});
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
        for(const [i,pixel] of pixels.entries()){
          assert(uploads[i].rgb.every((channel,j)=>Math.abs(channel-pixel[j])<45),
            uploads[i].label+' missing from recording: '+pixel);
        }
      }
      if(spec.restoreOriginal){
        await page.locator('#rtrnPhotoTab').click();
        await opened(page.locator('#wallFramesFold'));
        for(let i=0;i<uploads.length;i++){
          const id=spec.signPrefix+(i+1);
          await page.locator('.frame-edit-card[data-frame-id="'+id+'"]').getByRole('button',{name:/Restore original/}).click();
          await page.waitForFunction(id=>!document.querySelector('#framePortraits [data-frame-id="'+id+'"]'),id);
        }
        assert.equal(await page.locator(signSelector).count(),0);
      }
      await choose(page,'original-podcast',mobile);
      assert.equal(await page.locator(signSelector).count(),0);
      assert.deepEqual(errors,[]);
      await ctx.close();
      console.log((mobile?'Phone portrait and landscape':'Desktop and saved video')+' passed '+spec.title+' seat and photo checks.');
    }
  }finally{
    await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }

}
