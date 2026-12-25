import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';

const specs=[{id:'freeway-message-board',limit:1,photo:'Overpass sign photo'},{id:'times-square',limit:2,photo:'Times Square screen photo'},{id:'freeway-billboard',limit:4,photo:'Freeway billboard photo'},{id:'drive-in-movie',limit:4,photo:'Drive-in screen photo'}];
const assets=new Map(await Promise.all(specs.map(async({id})=>['/'+id+'.jpg',await readFile(new URL('../'+id+'.jpg',import.meta.url))])));
const html=await readFile(new URL('../index.html',import.meta.url));
const server=createServer((req,res)=>{
 const jpg=assets.get(req.url);
 if(jpg)res.writeHead(200,{'Content-Type':'image/jpeg'}).end(jpg);
 else if(req.url==='/')res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html);
 else res.writeHead(404).end();
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({executablePath:process.env.RTRN_CHROMIUM_PATH||undefined,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const url='http://127.0.0.1:'+server.address().port;
async function choose(page,spec){
 if(!await page.locator('#sceneFold').evaluate(e=>e.open))await page.locator('#sceneFold>summary').click();
 const button=page.locator('#sceneList [data-scene="'+spec.id+'"]');
 const category=button.locator('xpath=ancestor::details[contains(@class,"scene-category")]');
 if(!await category.evaluate(e=>e.open))await category.locator(':scope>summary').click();
 await button.click();
 await page.waitForFunction(id=>{
  const im=document.getElementById('stageBackgroundImage');
  return im.complete&&im.naturalWidth===1600&&im.src.endsWith('/'+id+'.jpg');
 },spec.id);
}
async function fit(page,expected){
 const result=await page.evaluate(()=>{
  const ids=['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4','rtrnSeatPlaceholder5'];
  const stage=document.getElementById('stage').getBoundingClientRect();
  const boxes=ids.map(id=>document.getElementById(id)).filter(e=>!e.hidden&&!!e.getClientRects().length).map(e=>{
   const r=e.getBoundingClientRect();
   return [(r.left-stage.left)/stage.width*100,(r.top-stage.top)/stage.height*100,r.width/stage.width*100,r.height/stage.height*100];
  });
  return {boxes,screen:window.RTRNFrameSlots()[0].box,overflow:document.documentElement.scrollWidth>innerWidth+1};
 });
 const {boxes,screen:[sx,sy,sw,sh],overflow}=result;
 assert.equal(boxes.length,expected);
 assert(!overflow,'Horizontal overflow on phone');
 for(const [[x,y,w,h],i] of boxes.map((b,i)=>[b,i])){
  assert(x>=sx&&y>=sy&&x+w<=sx+sw&&y+h<=sy+sh,'Box falls outside screen: '+JSON.stringify(result));
  assert(boxes.slice(i+1).every(([xx,yy,ww,hh])=>x+w<=xx||xx+ww<=x||y+h<=yy||yy+hh<=y),'Overlapping boxes');
 }
 if(expected===1){assert(boxes[0][2]>sw*.90&&boxes[0][3]>sh*.85,'Solo should fill the screen');}
}
try{
 for(const [name,width,height] of [['desktop',1280,900],['phone',390,844]]){
  const ctx=await browser.newContext({viewport:{width,height},isMobile:name==='phone',hasTouch:name==='phone',reducedMotion:'reduce'});
  const page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);
  for(const spec of specs){
   const layout=page.locator('#rtrnMovieLayout');
   await choose(page,spec);
   assert.equal(await layout.inputValue(),'1','Start each scene independently in Solo');
   assert.equal(await layout.locator('option:not([disabled])').count(),spec.limit+1);
   await fit(page,1);
   if(name==='desktop'&&process.env.RTRN_SCREEN_PREVIEWS)await page.locator('#stage').screenshot({path:process.env.RTRN_SCREEN_PREVIEWS+'/'+spec.id+'-solo.png'});
   for(let n=2;n<=spec.limit;n++){await layout.selectOption(String(n));await fit(page,n);}
   if(name==='desktop'&&process.env.RTRN_SCREEN_PREVIEWS)await page.locator('#stage').screenshot({path:process.env.RTRN_SCREEN_PREVIEWS+'/'+spec.id+'-group.png'});
   const quick=page.locator('#rtrnSeatQuick');
   if(spec.limit>1){
    await quick.selectOption('1');await fit(page,1);
    await quick.selectOption(String(spec.limit));await fit(page,spec.limit);
   }else{
    assert.equal(await quick.inputValue(),'1','Overpass is already Solo');
    assert(await quick.isDisabled(),'Overpass supports only one camera');
    await fit(page,1);
   }
   await layout.selectOption('0');await fit(page,0);
   assert(await quick.isEnabled(),'Photo-only can return to camera mode even on a one-seat screen');
   await quick.selectOption('1');await fit(page,1);
   await layout.selectOption('0');await fit(page,0);
   await page.locator('#rtrnMoviePhoto').click();
   const png=await page.evaluate(()=>{
     const c=document.createElement('canvas');c.width=80;c.height=45;
     const ctx=c.getContext('2d');ctx.fillStyle='#994ff0';ctx.fillRect(0,0,80,45);return c.toDataURL('image/png').split(',')[1];
   });
   const sel='#framePortraits [data-frame-id="'+spec.id+'-screen"] img';
   await page.getByLabel('Upload '+spec.photo,{exact:true}).setInputFiles({name:'Screen test.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
   await page.waitForFunction(sel=>document.querySelector(sel)?.naturalWidth,sel);
   await page.reload();await fit(page,0);
   await page.waitForFunction(sel=>document.querySelector(sel)?.naturalWidth,sel);
   await layout.selectOption(String(spec.limit));await fit(page,spec.limit);
   if(spec.id==='drive-in-movie'){
    const matte=page.locator('#framePortraits [data-frame-id="drive-in-movie-screen"][data-camera-matte="true"]');
    await matte.waitFor({state:'visible'});
    assert.equal(await matte.locator('img,video').count(),0,'No hidden media behind drive-in cameras');
    await layout.selectOption('1');await fit(page,1);
    await matte.waitFor({state:'visible'});
    assert.equal(await matte.locator('img,video').count(),0,'Solo drive-in also has a clean screen');
    await layout.selectOption('0');await fit(page,0);
    await page.waitForFunction(sel=>document.querySelector(sel)?.naturalWidth,sel);
    assert(await page.locator(sel).isVisible(),'Saved photo returns in photo-only mode');
    await layout.selectOption(String(spec.limit));await fit(page,spec.limit);
    await matte.waitFor({state:'visible'});
   }else assert(await page.locator(sel).isVisible(),'Photo also works behind cameras');
   if(name==='phone'){
    for(const [w,h] of [[320,640],[412,915],[844,390]]){
     await page.setViewportSize({width:w,height:h});await fit(page,spec.limit);
     await layout.selectOption('1');await fit(page,1);await layout.selectOption(String(spec.limit));
    }
    await page.setViewportSize({width,height});
   }
   await layout.selectOption('0');
  }
  await choose(page,specs[0]);await fit(page,0);
  assert.deepEqual(errors,[]);
  await ctx.close();
 }
 console.log('Overpass sign, Times Square, Freeway Billboard, and Drive-In Movie screen layouts, separate photo uploads, and phone sizes passed.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
