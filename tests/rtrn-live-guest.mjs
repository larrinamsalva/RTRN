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
        addTrack(track){if(track.kind==='audio')window.rtrnSentAudioTrack=track;}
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
    // Music & Creator Spotlight is a true two-seat desk, including a live
    // phone guest even if a host uses the Solo seat selector during the call.
    assert.match(await scene.textContent(),/Creator Spotlight/);
    const fitted=()=>page.evaluate(()=>{
      const stage=document.getElementById('stage').getBoundingClientRect();
      return ['cameraBox','rtrnRemoteGuestBox'].map(id=>{
        const b=document.getElementById(id).getBoundingClientRect();
        return {x:(b.left-stage.left)/stage.width*100,w:b.width/stage.width*100,bottom:(b.bottom-stage.top)/stage.height*100};
      });
    });
    for(const count of ['2','1','2']){
      await page.locator('#rtrnSeatQuick').selectOption(count);
      const [host,guest]=await fitted();
      assert(Math.abs(host.x-29.5)<1&&Math.abs(guest.x-50.5)<1,'Live guest occupies the fitted desk position, not a corner');
      assert(host.x+host.w<guest.x&&host.bottom<=63.3&&guest.bottom<=63.3,'Both live faces fit above the tabletop');
    }
    // Use synthetic tones only: confirm the actual audio track handed to
    // WebRTC carries music while mic is muted, and verify cue sequencing.
    const names=['Juanita.wav','Opener.wav','Wrong guest.wav'];
    function wave(hz,seconds=6){
      const rate=8000,n=rate*seconds,b=new Uint8Array(44+n*2),v=new DataView(b.buffer);
      for(const [off,s] of [[0,'RIFF'],[8,'WAVE'],[12,'fmt '],[36,'data']])for(let i=0;i<s.length;i++)b[off+i]=s.charCodeAt(i);
      v.setUint32(4,b.length-8,true);v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);v.setUint32(40,n*2,true);
      for(let i=0;i<n;i++)v.setInt16(44+i*2,8000*Math.sin(2*Math.PI*hz*i/rate),true);
      return Buffer.from(b);
    }
    await page.locator('#musicUpload').setInputFiles(names.map((name,i)=>({name,mimeType:'audio/wav',buffer:wave(330+i*110,name==='Opener.wav'?2:6)})));
    const cue=page.locator('#rtrnMusicCueTrack'),queue=page.locator('#rtrnMusicCueQueue'),songFold=page.locator('#rtrnSongPicker');
    assert(!await songFold.evaluate(el=>el.open),'Compact song list starts collapsed');
    assert(await cue.isHidden(),'Song choice is hidden until the picker opens');
    await songFold.locator(':scope > summary').click();
    assert(await cue.isVisible(),'Opening the picker makes the real saved songs available');
    await page.waitForFunction(()=>document.getElementById('rtrnMusicCueTrack').options.length===4);
    const ids=await cue.evaluate(el=>Object.fromEntries([...el.options].map(o=>[o.text,o.value])));
    for(const name of ['Juanita.wav','Opener.wav']){await cue.selectOption(ids[name]);await page.locator('#rtrnMusicCueAdd').click();}
    await page.locator('#rtrnMusicQueueEdit > summary').click();
    await page.locator('#rtrnMusicQueueUp').click();
    assert.deepEqual(await queue.evaluate(el=>[...el.options].slice(1).map(o=>o.value)),[ids['Opener.wav'],ids['Juanita.wav']]);
    await page.locator('#rtrnMicQuick').click();
    assert(await page.locator('#rtrnSilentRecording').isChecked());
    // Confirm real playback (play() can unpause before metadata is ready).
    const waitPlaying=name=>page.waitForFunction(name=>{
      const p=document.getElementById('musicPlayer');
      return document.getElementById('nowPlaying').textContent.includes(name)&&
        Number.isFinite(p.duration)&&p.duration>0&&p.readyState>=2&&!p.paused&&!p.ended&&p.currentTime>0;
    },name);
    const playCue=async name=>{
      await queue.selectOption(ids[name]);await page.locator('#rtrnMusicQueuePlay').click();
      await waitPlaying(name);
    };
    const waitFinished=name=>page.waitForFunction(name=>{
      const p=document.getElementById('musicPlayer');
      return p.ended&&document.getElementById('nowPlaying').textContent.includes(name)&&
        document.getElementById('rtrnMusicCueStatus').textContent.startsWith('Finished: '+name);
    },name);
    await playCue('Juanita.wav');
    await songFold.locator(':scope > summary').click();
    assert(await cue.isHidden(),'Collapsing the song list does not stop playback');
    assert(await page.locator('#rtrnRoomMusic').isVisible(),'Room music stays accessible while the song list is closed');
    assert(await page.evaluate(()=>window.rtrnSentAudioTrack?.readyState==='live'&&window.rtrnSentAudioTrack.enabled));
    await page.evaluate(async()=>{
      const ctx=new AudioContext();await ctx.resume();
      const src=ctx.createMediaStreamSource(new MediaStream([window.rtrnSentAudioTrack])),analyser=ctx.createAnalyser();
      src.connect(analyser);window.rtrnTestRms=()=>{const data=new Float32Array(analyser.fftSize);analyser.getFloatTimeDomainData(data);return Math.sqrt(data.reduce((sum,v)=>sum+v*v,0)/data.length)};
      window.rtrnTestAudioCtx=ctx;
    });
    await page.waitForFunction(()=>window.rtrnTestRms()>0.025);
    assert.match(await page.locator('#rtrnMusicCueStatus').textContent(),/Juanita.wav/);
    // Independent mix-minus switch: only music destined for the room is muted.
    const roomMusic=page.locator('#rtrnRoomMusic');
    assert.equal(await roomMusic.getAttribute('aria-pressed'),'true');
    const musicVolume=await page.locator('#rtrnMusicLevel').textContent();
    const beforeRoomMute=await page.locator('#musicPlayer').evaluate(el=>el.currentTime);
    await roomMusic.click();
    assert.equal(await roomMusic.getAttribute('aria-pressed'),'false');
    await page.waitForFunction(()=>window.rtrnTestRms()<0.005);
    assert(await page.locator('#musicPlayer').evaluate(el=>!el.paused&&!el.ended&&el.currentTime>0),'Host music keeps playing while room music is off');
    assert.equal(await page.locator('#rtrnMusicLevel').textContent(),musicVolume);
    assert(await page.evaluate(()=>window.rtrnSentAudioTrack.readyState==='live'));
    await roomMusic.click();
    await page.waitForFunction(()=>window.rtrnTestRms()>0.025);
    assert(await page.locator('#musicPlayer').evaluate((el,t)=>el.currentTime>t,beforeRoomMute),'Turning room music back on does not restart the song');
    console.log((mobile?'Phone':'Desktop')+' guest music switch independently mutes and restores the actual outbound WebRTC music.');
    await page.locator('#rtrnStopMusicQuick').click();
    await page.waitForFunction(()=>window.rtrnTestRms()<0.005);
    assert(await page.evaluate(()=>window.rtrnSentAudioTrack.readyState==='live'),'Mute/Stop must not kill the guest audio track');
    console.log((mobile?'Phone':'Desktop')+' guest outbound music plays with mic muted and stops without disconnecting the track.');
    await songFold.locator(':scope > summary').click();
    assert(await cue.isVisible());
    assert(!await page.locator('#rtrnMusicQueueAuto').isChecked());
    await playCue('Opener.wav');
    // Let the short local WAV finish naturally. Do not seek using an
    // uninitialized duration or manually dispatch an ended event.
    await waitFinished('Opener.wav');
    assert.match(await page.locator('#nowPlaying').textContent(),/Opener.wav/);
    await page.locator('#rtrnMusicQueueAuto').check();
    await playCue('Opener.wav');
    await waitPlaying('Juanita.wav');
    await waitFinished('Juanita.wav');
    assert.match(await page.locator('#nowPlaying').textContent(),/Juanita.wav/,'Queue must end without playing another guest song');
    console.log((mobile?'Phone':'Desktop')+' ordered music cues, opt-in auto-play and final cue stop passed.');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await page.evaluate(()=>window.rtrnTestAudioCtx.close());
    const selected=await scene.textContent();
    await page.locator('#rtrnLiveGuestEnd').click();
    await page.waitForFunction(()=>/ended/.test(document.getElementById('rtrnLiveGuestStatus').textContent));
    assert.equal(await scene.textContent(),selected);
    assert(closed&&offered);
    assert(await page.evaluate(()=>window.rtrnSentAudioTrack.readyState==='ended'),'End room releases outbound audio track');
    assert(await page.locator('#rtrnRemoteGuestBox').isHidden());
    assert.equal(await page.locator('#rtrnLiveGuestLink').inputValue(),'');
    assert.deepEqual(errors,[]);
    await page.reload();
    assert(!await songFold.evaluate(el=>el.open),'Reload keeps song picker compact');
    await page.waitForFunction(()=>document.getElementById('rtrnMusicCueQueue').options.length===3);
    assert.deepEqual(await queue.evaluate(el=>[...el.options].slice(1).map(o=>o.value)),[ids['Opener.wav'],ids['Juanita.wav']]);
    assert(!await page.locator('#rtrnMusicQueueAuto').isChecked(),'Automatic playback resets to off for a new show');
    assert.deepEqual(errors,[]);
    await context.close();
    console.log((mobile?'Phone-sized':'Desktop')+' guest flow keeps the chosen scene and supports scene changes.');
  }
}finally{await browser.close();await new Promise(r=>server.close(r));}
