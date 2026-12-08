import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const files = await Promise.all(['index.html','rtrn-live-guest.js'].map(f=>readFile(new URL('../'+f,import.meta.url))));
const server=createServer((req,res)=>{
  const js=req.url==='/rtrn-live-guest.js';
  if(req.url!=='/'&&!js){res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':js?'application/javascript':'text/html; charset=utf-8'}).end(files[+js]);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({executablePath:process.env.RTRN_CHROMIUM_PATH||undefined,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const hosted='https://rtrn-guest-call-test.larrina.chatgpt.site';
try{
  for (const mobile of [false,true]){
    const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:900},isMobile:mobile,hasTouch:mobile,permissions:['camera','microphone']});
    let offered=false,closed=false,polled=0;
    await context.addInitScript(()=>{
      // Deterministic synthetic peer media; real Internet ICE is not under test.
      window.RTCPeerConnection=class{
        connectionState='new';
        addTrack(){}
        async createOffer(){return {type:'offer',sdp:'test'};}
        async setLocalDescription(d){this.localDescription=d;}
        async setRemoteDescription(d){
          this.remoteDescription=d;
          const cam=document.getElementById('cameraVideo').srcObject.getVideoTracks()[0];
          this.ontrack?.({track:cam.clone()});this.connectionState='connected';this.onconnectionstatechange?.();
        }
        async addIceCandidate(){}
        close(){this.connectionState='closed';}
      };
    });
    await context.route(hosted+'/api/rooms**',async route=>{
      const req=route.request(),path=new URL(req.url()).pathname,method=req.method();
      let json;
      if(method==='OPTIONS'){await route.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,DELETE,OPTIONS','access-control-allow-headers':'content-type,x-rtrn-room-key'}});return;}
      if(path==='/api/rooms'&&method==='POST')json={code:'TEST1234',hostKey:'NEVER-SHARE'};
      else{
        assert.equal(req.headers()['x-rtrn-room-key'],'NEVER-SHARE');
        if(method==='DELETE'){closed=true;json={closed:true};}
        else if(method==='POST'){assert.equal(req.postDataJSON().type,'offer');offered=true;json={sent:true};}
        else{polled++;json={hasGuest:true,signals:polled===1?[{id:1,type:'joined'}]:offered&&polled===2?[{id:2,type:'answer',data:{type:'answer',sdp:'test'}}]:[]};}
      }
      await route.fulfill({json,headers:{'access-control-allow-origin':'*'}});
    });
    const page=await context.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto('http://127.0.0.1:'+server.address().port);
    const scene=page.locator('#sceneStatus'),invite=page.locator('#rtrnInviteQuick');
    const select=async id=>{
      const fold=page.locator('#sceneFold');
      if(!await fold.evaluate(d=>d.open))await fold.locator(':scope > summary').click();
      const option=page.locator('#sceneList [data-scene="'+id+'"]');
      const category=option.locator('xpath=ancestor::details[contains(@class,"scene-category")]');
      if(!await category.evaluate(d=>d.open))await category.locator(':scope > summary').click();
      await option.click();
    };
    await select('friday-night-sports-booth');
    assert.match(await scene.textContent(),/Friday Night Sports Booth/i);
    const before=await scene.textContent();
    await (mobile?invite.tap():invite.click());
    assert.equal(await scene.textContent(),before);
    assert(await page.locator('#rtrnLiveGuestCreate').isVisible());
    await page.locator('#rtrnLiveGuestCreate').click();
    await page.waitForFunction(()=>document.getElementById('rtrnLiveGuestLink').value);
    assert.equal(await page.locator('#rtrnLiveGuestLink').inputValue(),hosted+'/guest.html?room=TEST1234');
    await page.waitForFunction(()=>!document.getElementById('rtrnRemoteGuestBox').hidden);
    assert.equal(await scene.textContent(),before);
    assert.equal(await page.locator('#rtrnSecondBox').evaluate(e=>getComputedStyle(e).visibility),'hidden');
    for(const id of ['original-podcast','freeway-message-board','dance-retro','music']){
      await select(id);
      assert(await page.locator('#rtrnRemoteGuestBox').isVisible(),'Guest lost after switching to '+id);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    }
    const selected=await scene.textContent();
    await page.locator('#rtrnLiveGuestEnd').click();
    await page.waitForFunction(()=>/ended/.test(document.getElementById('rtrnLiveGuestStatus').textContent));
    assert.equal(await scene.textContent(),selected);
    assert(closed&&offered);
    assert(await page.locator('#rtrnRemoteGuestBox').isHidden());
    assert.equal(await page.locator('#rtrnLiveGuestLink').inputValue(),'');
    assert.deepEqual(errors,[]);
    await context.close();
    console.log((mobile?'Phone-sized':'Desktop')+' guest flow keeps the chosen scene and supports scene changes.');
  }
}finally{await browser.close();await new Promise(r=>server.close(r));}
