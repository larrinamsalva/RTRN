import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { execFileSync, spawnSync } from 'node:child_process';
// Run live guest audio and cue regressions before the longer studio suite.
await import("./rtrn-live-guest.mjs");
const html = await readFile(new URL('../index.html', import.meta.url));
const beachAssetName='a_crisp_sunlit_photorealistic_beach_lounge_scene.png';
const beachAsset=await readFile(new URL('../'+beachAssetName,import.meta.url));
const mountainAssetName='golden_mountain_lake_lounge.png';
const mountainAsset=await readFile(new URL('../'+mountainAssetName,import.meta.url));
const porchAssetName='a_photorealistic_warmly_lit_countryside_front_por.png';
const porchAsset=await readFile(new URL('../'+porchAssetName,import.meta.url));
const gazeboAssetName='a_highly_detailed_photorealistic_cozy_garden_gaz.png';
const gazeboAsset=await readFile(new URL('../'+gazeboAssetName,import.meta.url));
const brandedGazeboAssetName='a_highly_detailed_photorealistic_richly_lit_gard.png';
const brandedGazeboAsset=await readFile(new URL('../'+brandedGazeboAssetName,import.meta.url));
const newAssets = new Map();
for(const filename of ['sunset_cannabis_field_lounge.png','midnight_lounge_cannabis_studio.png','moonlit_purple_gold_garden_lounge.png'])newAssets.set('/'+filename,await readFile(new URL('../'+filename,import.meta.url)));
const danceAssets = [
  ['dance-purple','dance_purple_club.png'],
  ['dance-retro','dance_retro_disco.png'],
  ['dance-rooftop','dance-rooftop-roller-disco.jpg'],
  ['dance-barn','dance-country-line-dance-barn.jpg'],
  ['dance-moonlit-beach','dance-moonlit-beach-party-guests.jpg'],
  ['dance-sock-hop','dance-fifties-sock-hop.jpg'],
  ['dance-underground-hip-hop','dance-underground-hip-hop.jpg'],
  ['dance-street-breaking','dance-street-breaking.jpg'],
  ['dance-castle-ballroom','dance-castle-ballroom.jpg'],
  ['dance-velvet-masquerade','dance-velvet-masquerade.jpg'],
  ['dance-midnight-mask-ball','dance-midnight-mask-ball.jpg'],
  ['dance-spin-cycle-disco','dance-spin-cycle-disco.jpg'],
  ['dance-sunny-beach-party','dance-sunny-beach-party.jpg'],
  ['dance-salsa-on-the-block','dance-salsa-on-the-block.jpg'],
  ['dance-midnight-swing-club','dance-midnight-swing-club.jpg'],
  ['dance-zero-gravity-party','dance-zero-gravity-party.jpg']
];
const vintageAssets=new Map();
for(const filename of ['headshots-space-crew.png','headshots-western-posse.png','headshots-royal-court.png','headshots-disco-crew.png','headshots-backyard-bbq.png','headshots-beach-boardwalk.png','headshots-scooter-grand-prix.png','headshots-beach-glam.png','headshots-muscle-beach.png','headshots-backwoods-comedy.png','headshots-gothic-vampires.png','headshots-glam-fashion-dolls.png','headshots-skydiving.png','headshots-whitewater-rafting.png','headshots-motocross.png','headshots-roller-coaster.png','headshots-horseback-riding.png','headshots-bicycle-riders.png','headshots-hippie-festival.png','headshots-alien-crew.png','headshots-native-heritage.png','headshots-senior-underwear-runway.png','headshots-senior-laundry-day.png','headshots-limo-pool-party.png','headshots-chicken-band.png','headshots-toilet-throne-meeting.png','headshots-dino-dance-party.png','headshots-noir-nightclub.png','headshots-retro-diner-1950s.png','headshots-i5-scooter-racers.png','headshots-senior-metal-band.png','headshots-stadium-rock-concert.png','headshots-grandpa-rap-crew.png','headshots-wrestling-showdown.png','headshots-granny-motorcycle-gang.png','headshots-shopping-cart-racers.png','headshots-country-beauty-pageant.png','headshots-sumo-tournament.png','headshots-airport-security-chaos.png','headshots-sixty-year-reunion.png','headshots-senior-olympics.png','headshots-country-boy-band.png','headshots-granny-tattoo-parlor.png','headshots-underwear-superheroes.png','headshots-executive-office-meeting.png','headshots-creative-office-meeting.png','headshots-monday-office-meeting.png','headshots-mayhem-manor.png','headshots-bluegrass.png','headshots-opera.png','headshots-orchestra.png','headshots-backwoods-blues.png','headshots-baby-band.png','headshots-toddler-band.png','headshots-faces-alien.png','headshots-faces-adult.png','headshots-faces-senior.png','headshots-faces-specialty.png','drive-in-movie.jpg','times-square.jpg','freeway-billboard.jpg', 'freeway-message-board.jpg','movie-theater.jpg','vintage_tea_room.jpg','vintage_good_old_days.jpg','creekside-conversation.jpg','mothership-sidewalk.jpg','spaceship-cockpit.jpg','castle-after-dark.jpg','medieval-round-table.jpg','office-boardroom.jpg','public-town-hall.jpg','space-mission-council.jpg','country-backwoods-meeting.jpg','garden-council-meeting.jpg','midnight-rooftop-meeting.jpg','private-jet-meeting.jpg','viking-council.jpg','secret-bunker-meeting.jpg','underwater-council.jpg','wild-west-roundtable.jpg','millionaire-yacht-meeting.jpg','enchanted-forest-council.jpg','luxury-train-meeting.jpg','redneck-garage-council.jpg','grandmas-kitchen-council.jpg','alien-earth-committee.jpg','clown-boardroom.jpg','last-five-survivors.jpg','judgment-day-council.jpg','rv-park-committee.jpg','pirate-captains-council.jpg','dj-neon-nightclub.jpg','dj-beach-sunset.jpg','dj-rooftop-skyline.jpg','dj-retro-disco.jpg','dj-warehouse-rave.jpg','dj-festival-mainstage.jpg','dj-space-station.jpg','dj-country-barn.jpg','secret-library.jpg','rose-courtyard.jpg','recognition-comedy-stage.jpg','green-room-lounge.jpg','gothic-fireside.jpg','mount-shasta-lemurian-cave.jpg','lemurian-crystal-city.jpg','friday-night-sports-booth.jpg','midnight-crystal-lounge.jpg','rainy-record-loft.jpg','snowy-cabin-porch.jpg','thunderstorm-diner.jpg','northern-lights-campfire.jpg','summer-fishing-lake.jpg','offroad-ridge-jump.jpg','limo-after-dark.jpg','white-horses-buggy.jpg','super-beetle-parade.jpg','clown-car-fire-ring.jpg','rubber-duck-car-wash.jpg','sidecar-sunday.jpg','helicopter-lake-tour.jpg','submarine-reef-dive.jpg','abandoned-house.jpg','grocery-checkout.jpg','turn-four-speedway.jpg','bark-speedway.jpg','petty-court.jpg','the-returns-desk.jpg','worst-job-interview.jpg','hot-dog-limo.jpg','pizza-arcade-ball-pit.jpg','retro-burger-counter.jpg','midnight-drive-thru.jpg','novas-fry-truck.jpg','twilight-taco-stand.jpg','retro-ice-cream-parlor.jpg','sidewalk-hot-dog-stand.jpg','crispy-chicken-counter.png','sub-sandwich-shop.png','donut-breakfast-shop.png','coffee-drive-thru.png','pizza-slice-counter.png','fish-and-chips-counter.png','burrito-food-truck.png','breakfast-drive-thru.png','noodle-takeout-counter.png','pretzel-mall-kiosk.png','high-noon-saloon.jpg',...danceAssets.map(([,filename])=>filename)])vintageAssets.set('/'+filename,await readFile(new URL('../'+filename,import.meta.url)));
const guestScript = await readFile(new URL('../rtrn-live-guest.js', import.meta.url));
const bundledCrowdAssets=new Map();
for(const name of ['laugh','aww','clap','cheer-concert'])bundledCrowdAssets.set('/sounds/'+name+'.mp3',await readFile(new URL('../sounds/'+name+'.mp3',import.meta.url)));
const hdAssets=new Map();
for(const name of ["bridge.js","rtrn-hd-worklet.js","rtrn-character-worklet.js","rtrn_audio_hd.wasm"])hdAssets.set("/audio-engine/"+name,await readFile(new URL("../audio-engine/"+name,import.meta.url)));
const server = createServer((req,res) => {
  const cuePath=new URL(req.url,'http://localhost').pathname;
  if(hdAssets.has(cuePath)){res.writeHead(200,{'Content-Type':cuePath.endsWith('.wasm')?'application/wasm':'text/javascript; charset=utf-8'});res.end(hdAssets.get(cuePath));return}
  if(bundledCrowdAssets.has(cuePath)){res.writeHead(200,{'Content-Type':'audio/mpeg'});res.end(bundledCrowdAssets.get(cuePath));return}
  if(new URL(req.url,'http://localhost').pathname==='/rtrn-live-guest.js'){res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8'});res.end(guestScript);return}
  if(vintageAssets.has(req.url)){res.writeHead(200,{'Content-Type':req.url.endsWith('.png')?'image/png':'image/jpeg'});res.end(vintageAssets.get(req.url));return}
  if(newAssets.has(req.url)){res.writeHead(200,{'Content-Type':'image/png'});res.end(newAssets.get(req.url));return}
  if(req.url==='/'+beachAssetName){res.writeHead(200,{'Content-Type':'image/png'});res.end(beachAsset);return}
  if(req.url==='/'+mountainAssetName){res.writeHead(200,{'Content-Type':'image/png'});res.end(mountainAsset);return}
  if(req.url==='/'+porchAssetName){res.writeHead(200,{'Content-Type':'image/png'});res.end(porchAsset);return}
  if(req.url==='/'+gazeboAssetName){res.writeHead(200,{'Content-Type':'image/png'});res.end(gazeboAsset);return}
  if(req.url==='/'+brandedGazeboAssetName){res.writeHead(200,{'Content-Type':'image/png'});res.end(brandedGazeboAsset);return}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html)
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser = await chromium.launch({executablePath:process.env.RTRN_CHROMIUM_PATH||undefined,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const url = 'http://127.0.0.1:'+server.address().port;
async function chooseScene(p,id,touch=false){
  const button=p.locator('#sceneList [data-scene="'+id+'"]');
  const category=button.locator('xpath=ancestor::details[contains(@class,"scene-category")]');
  if(!await category.evaluate(node=>node.open))await category.locator(':scope > summary').click();
  if(touch)await button.tap();else await button.click();
}
async function chooseAllSeats(p){const selector=p.locator('#rtrnSeatQuick');const max=await selector.evaluate(el=>Math.max(...Array.from(el.options).filter(o=>!o.disabled).map(o=>Number(o.value))));await selector.selectOption(String(max));}
async function checkQuickControls(p){
  const bounds=async selector=>await p.locator(selector).boundingBox();
  const [stage,record,stopRecord,camera,stopCamera,voiceMixer,musicMixer]=await Promise.all([
    bounds('.stage-shell'),bounds('#rtrnRecordQuick'),bounds('#rtrnStopRecordQuick'),bounds('#rtrnCameraQuick'),bounds('#rtrnCameraStopQuick'),bounds('#rtrnMicControls .rtrn-audio-mix'),bounds('#rtrnMusicControls .rtrn-audio-mix')
  ]);
  assert(record&&camera&&voiceMixer&&musicMixer&&stage,'Top controls and separated compact mixers are available');
  assert(stopRecord&&stopCamera,'Stop controls are visible');
  for(const box of [record,stopRecord,camera,stopCamera])assert(box.width>=44&&box.width<=84&&box.height>=44&&box.height<=48,'Each start/stop control is a compact independent touch-sized box');
  assert(Math.abs(record.y-stopRecord.y)<2&&stopRecord.x>=record.x+record.width-2,'Start and stop recording are adjacent');
  assert(Math.abs(camera.y-stopCamera.y)<2&&stopCamera.x>=camera.x+camera.width-2,'Start and stop camera are adjacent');
  assert(record.y>=stage.y+stage.height-2&&record.y-stage.y-stage.height<30,'Start controls immediately below the preview');
  const cameraBox=await bounds('#rtrnCameraControls'),launchRow=await bounds('#rtrnLaunchRow');
  assert(cameraBox&&launchRow,'Recording and camera share the first compact control box');
  assert(cameraBox.y>=stage.y+stage.height-1&&cameraBox.y-stage.y-stage.height<=3,'The shared control box sits flush against the preview');
  assert(launchRow.y-cameraBox.y<=6&&launchRow.height<=46,'Four buttons occupy the first compact row');
  assert(Math.abs(record.y-camera.y)<2&&stopRecord.x+stopRecord.width<=camera.x+1,'Recording and camera pairs share the same row');
  assert(await p.locator('#rtrnLaunchRow').evaluate(el=>!document.getElementById('stage').contains(el)&&el.closest('#rtrnCameraControls')&&['rtrnRecordQuick','rtrnStopRecordQuick','rtrnCameraQuick','rtrnCameraStopQuick'].every(id=>el.contains(document.getElementById(id)))),'All four actual buttons are in the camera box outside program output');
  assert.equal(await p.locator('#rtrnRecordStart,#rtrnRecordStop').count(),0,'No duplicate recording buttons far down in the settings');
  assert(voiceMixer.y>=camera.y-2&&musicMixer.y>=camera.y-2,'Voice and music levels are under the camera area');
  const seatPicker=await bounds('.rtrn-seat-picker');assert(seatPicker&&seatPicker.height>=44&&seatPicker.height<=48&&seatPicker.y>=camera.y-2,'Seat selector sits beside or directly below the camera pair');
  assert.equal(await p.locator('.rtrn-audio-mix input[type="range"]').count(),0,'No sliders in the quick mixer');
  for(const id of ['rtrnVoiceMinus','rtrnVoicePlus','rtrnMusicMinus','rtrnMusicPlus']){
    const b=await bounds('#'+id);
    assert(b&&b.width>=44&&b.height>=44,'Keep a full-sized touch target: '+id);
    const mixer=id.startsWith('rtrnVoice')?voiceMixer:musicMixer;
    assert(b.x>=mixer.x&&b.x+b.width<=mixer.x+mixer.width+1,'Volume controls fit their own mixer: '+id);
  }
  const groups={rtrnCameraControls:['rtrnCameraQuick','rtrnCameraStopQuick','rtrnSeatQuick','rtrnCameraZoomMinus','rtrnBoxSeat','rtrnSeatLightFold','rtrnCameraFold','rtrnSeatsFold','rtrnHeadShotCostumeControl'],rtrnMicControls:['rtrnMicQuick','rtrnVoiceMinus','rtrnCharacterPreset','rtrnAudioSetup','rtrnVoiceSettings'],rtrnMusicControls:['rtrnMusicQuick','rtrnStopMusicQuick','rtrnMusicMinus','rtrnShowMusic','rtrnRoomMusicSwitch','rtrnQuickFX']};
  for(const [group,ids] of Object.entries(groups))for(const id of ids){assert.equal(await p.locator('#'+id).count(),1,'No duplicated control: '+id);assert(await p.locator('#'+id).evaluate((el,group)=>el.closest('#'+group)!==null,group),id+' is in '+group);}
  for(const id of ['prompterButton','rtrnInviteQuick','rtrnPodcastQuick','rtrnLiveQuick','rtrnBleepQuick','rtrnStageDirectorQuick'])assert(await p.locator('#'+id).evaluate(el=>el.parentElement.classList.contains('rtrn-show-tool-row')),id+' shares the script tools row');
  const zoom=await bounds('.rtrn-camera-zoom');
  assert(zoom,'Camera zoom is visible alongside the mixer');
  const mic=await bounds('#rtrnMicQuick');
  assert(mic&&mic.width>=44&&mic.width<=84&&mic.height>=44&&mic.height<=48,'Mic toggle matches the compact shortcut size');
  for(const selector of ['[aria-label="Voice volume"]','[aria-label="Music volume"]','.rtrn-camera-zoom']){
    const tile=await bounds(selector);
    assert(tile&&tile.width>=128&&tile.width<=136&&tile.height>=44&&tile.height<=48,'Compact mixer tile: '+selector);
    const controls=p.locator(selector+' .rtrn-volume-step');
    const minus=await controls.locator('button').first().boundingBox(),plus=await controls.locator('button').last().boundingBox(),level=await controls.locator('output').boundingBox();
    assert(minus&&plus&&level&&minus.x+minus.width<=level.x+1&&level.x+level.width<=plus.x+1,'Volume readout fits between two separate touch targets: '+selector);
  }
  for(const id of ['rtrnCameraZoomMinus','rtrnCameraZoomPlus']){
    const b=await bounds('#'+id);
    assert(b&&b.width>=44&&b.height>=44,'Camera zoom has touch-sized buttons');
    assert(b.x>=zoom.x&&b.x+b.width<=zoom.x+zoom.width+1,'Camera zoom fits its control group');
  }
}
try {
  // Quick video-box sizing is independent of zoom, per-seat, and per-scene.
  const boxContext=await browser.newContext({viewport:{width:1440,height:900}});
  try{
    const p=await boxContext.newPage(),errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    const chooseBoxScene=async id=>{
      const fold=p.locator('#sceneFold');
      if(!await fold.evaluate(el=>el.open))await fold.locator(':scope > summary').click();
      await chooseScene(p,id);
      if(await fold.evaluate(el=>el.open))await fold.locator(':scope > summary').click();
    };
    await p.goto(url);
    await chooseBoxScene('medieval-round-table');
    await chooseAllSeats(p);
    const select=p.locator('#rtrnBoxSeat'),level=p.locator('#rtrnBoxLevel');
    const plus=p.locator('#rtrnBoxPlus'),minus=p.locator('#rtrnBoxMinus'),reset=p.locator('#rtrnBoxReset');
    const rect=async id=>await p.locator(id).boundingBox();
    const originalHost=await rect('#cameraBox'),originalGuest=await rect('#rtrnSeatPlaceholder5');
    assert(originalHost&&originalGuest,'Both host and fourth guest boxes are visible');
    assert.equal(await select.locator('option').count(),5);
    const originalZoom=await p.locator('#rtrnCameraZoomLevel').textContent();
    await select.selectOption('5');await plus.click();
    assert.equal(await level.textContent(),'110%');
    const enlarged=await rect('#rtrnSeatPlaceholder5');
    assert(enlarged.width>originalGuest.width*1.08&&enlarged.height>originalGuest.height*1.08,'Resize the guest frame in both directions');
    assert(Math.abs((await rect('#cameraBox')).width-originalHost.width)<1,'Other seats retain their sizes');
    await select.selectOption('1');await minus.click();
    assert.equal(await level.textContent(),'90%');
    assert((await rect('#cameraBox')).width<originalHost.width*.92,'Host frame shrinks');
    assert.equal(await p.locator('#rtrnCameraZoomLevel').textContent(),originalZoom,'Video frame size does not change camera zoom');
    await reset.click();assert.equal(await level.textContent(),'100%');
    assert(Math.abs((await rect('#cameraBox')).width-originalHost.width)<1,'Reset restores the existing scene preset');
    await select.selectOption('5');
    assert.equal(await level.textContent(),'110%','Reset one seat only');
    await chooseBoxScene('dj-neon-nightclub');await chooseAllSeats(p);
    await select.selectOption('5');assert.equal(await level.textContent(),'100%','New scene keeps its original sizes');
    await chooseBoxScene('medieval-round-table');await chooseAllSeats(p);
    await select.selectOption('5');assert.equal(await level.textContent(),'110%','Scene switch restores adjustment');
    await p.reload();await chooseBoxScene('medieval-round-table');await chooseAllSeats(p);
    await select.selectOption('5');assert.equal(await level.textContent(),'110%','Adjustment survives refresh');
    await p.locator('#rtrnSeatQuick').selectOption('1');
    assert.equal(await select.locator('option').count(),1,'Only visible seats can be selected');
    const solo=await rect('#cameraBox');
    assert(solo.width>originalHost.width*1.4&&solo.height>originalHost.height*1.4,'Solo is larger and taller than the group preset');
    const axis=p.locator('#rtrnBoxAxis'),max=p.locator('#rtrnBoxMax');
    await axis.selectOption('height');await max.click();
    const tall=await rect('#cameraBox');
    assert(tall.height>solo.height&&Math.abs(tall.width-solo.width)<1,'Height Max grows only height');
    assert(await max.isDisabled(),'Height reaches the actual stage limit');
    const stageBounds=await rect('#stage');
    assert(tall.y>=stageBounds.y-1&&tall.y+tall.height<=stageBounds.y+stageBounds.height+1,'Maximum box remains in the stage');
    await minus.click();
    const shorter=await rect('#cameraBox');assert(shorter.height<tall.height&&Math.abs(shorter.width-tall.width)<1,'Height minus allows adjustment down from Max');
    await axis.selectOption('width');await plus.click();
    const wider=await rect('#cameraBox');assert(wider.width>shorter.width&&Math.abs(wider.height-shorter.height)<1,'Width changes without changing height');
    await reset.click();const resetSolo=await rect('#cameraBox');
    assert(Math.abs(resetSolo.width-solo.width)<1&&Math.abs(resetSolo.height-solo.height)<1,'Reset restores larger Solo framing');
    await axis.selectOption('both');await chooseAllSeats(p);
    assert(Math.abs((await rect('#cameraBox')).width-originalHost.width)<1,'Solo edits do not affect a group layout');
    await select.selectOption('5');assert.equal(await level.textContent(),'110%','Guest adjustment still saved');
    await chooseBoxScene('news');await chooseAllSeats(p);
    const newsGroup=await rect('#cameraBox');await p.locator('#rtrnSeatQuick').selectOption('1');
    assert((await rect('#cameraBox')).width>newsGroup.width,'News no longer shrinks in Solo');
    await chooseBoxScene('dance-purple');await select.selectOption('1');
    await axis.selectOption('width');const danceBefore=await rect('#cameraBox');
    await minus.click();assert((await rect('#cameraBox')).width<danceBefore.width,'Fixed dance layouts also resize');
    await reset.click();
    await p.setViewportSize({width:390,height:844});
    for(const control of [select,axis,plus,minus,max,reset]){
      const b=await control.boundingBox();assert(b&&b.height>=44&&b.x>=0&&b.x+b.width<=391,'Phone resize controls fit with usable touch targets');
    }
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Phone layout does not overflow');
    assert.deepEqual(errors,[],'No box sizing page errors');
    console.log('Quick video box size: five seats, larger Solo, separate width and height, maximum size, group isolation, reset, scene persistence and phone controls passed.');
    // The script remains beside the live controls, never inside the broadcast.
    const dock=p.locator('#rtrnScriptDock'),toggle=p.locator('#prompterButton'),panel=p.locator('#telepanel'),notes=p.locator('#scriptText');
    assert(await dock.evaluate(el=>el.parentElement.classList.contains('rtrn-record-top')&&el.previousElementSibling.classList.contains('rtrn-control-strip')));
    for(const [width,height] of [[390,844],[1440,900]]){
      await p.setViewportSize({width,height});
      const groups=await Promise.all(['rtrnCameraControls','rtrnMicControls','rtrnMusicControls'].map(id=>p.locator('#'+id).boundingBox()));
      for(const b of groups)assert(b&&b.x>=0&&b.x+b.width<=width+1,'Grouped controls fit the viewport');
      assert(groups[1].y>=groups[0].y+groups[0].height-1&&groups[2].y>=groups[0].y+groups[0].height-1,'Voice and music follow the camera section');
      const toolButtons=await dock.locator('.rtrn-show-tool-row > button').evaluateAll(els=>els.map(el=>{const b=el.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height}}));
      assert.equal(toolButtons.length,6,'Script and show shortcuts share one toolbar');
      assert(toolButtons.every(b=>b.x>=0&&b.x+b.w<=width+1&&b.h>=44),'Show tools are visible with phone-sized targets');
      if(width===1440)assert(toolButtons.every(b=>Math.abs(b.y-toolButtons[0].y)<2),'All six show tools are on one desktop row');
      const strip=await p.locator('.rtrn-control-strip').boundingBox(),bounds=await dock.boundingBox(),volume=await p.locator('.rtrn-box-size').boundingBox();
      assert(strip&&bounds&&volume&&bounds.y>=strip.y+strip.height-1&&bounds.y-strip.y-strip.height<=10,'Script dock is directly below the compact controls');
      assert(bounds.y>=volume.y+volume.height-1,'Script remains under the video-box controls');
      assert.equal(await toggle.getAttribute('aria-expanded'),'false');
      await toggle.click();assert(await panel.isVisible());assert.equal(await toggle.getAttribute('aria-expanded'),'true');
      const field=await notes.boundingBox();
      assert(field&&field.height>=100&&field.height<=215&&field.x>=0&&field.x+field.width<=width+1,'Compact editor fits desktop and phone');
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Open script does not overflow');
      await notes.fill('Private RTRN rehearsal cue');
      assert(await p.locator('#rtrnPasteScript').isVisible()&&await p.locator('#rtrnSaveScript').isVisible(),'Script editing tools remain available');
      await p.evaluate(()=>document.body.classList.add('output-mode'));
      assert(!(await dock.isVisible()),'Private script is excluded from clean broadcast output');
      await p.evaluate(()=>document.body.classList.remove('output-mode'));
      await p.locator('#closeScript').click();
      assert(!(await panel.isVisible()));assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    }
    await p.reload();await toggle.click();assert.equal(await notes.inputValue(),'Private RTRN rehearsal cue','Notes still autosave after docking');
    await p.locator('#closeScript').click();
    assert.deepEqual(errors,[],'No docked script page errors');
    console.log('Docked script: proximity, compact size, autosave, privacy and phone/desktop checks passed.');
    const catalog=p.locator('#sceneFold'),catalogSummary=catalog.locator(':scope > summary');
    assert.equal(await catalog.count(),1,'Only the original scene picker exists');
    assert(await catalog.evaluate(el=>el.parentElement.classList.contains('rtrn-record-top')&&el.previousElementSibling.id==='rtrnScriptDock'&&el.nextElementSibling.id==='rtrnQuickSceneSwitch'),'Scene catalog is docked beside the quick switch under the video controls');
    assert(!await catalog.evaluate(el=>el.open),'Scene catalog starts collapsed');
    for(const [width,height] of [[390,844],[1440,900]]){
      await p.setViewportSize({width,height});
      const picker=await catalog.boundingBox(),script=await dock.boundingBox(),recovery=await p.locator('#rtrnRecoveryPanel').boundingBox();
      assert(picker&&script&&recovery&&picker.y>=script.y+script.height-1&&picker.y-script.y-script.height<=12,'Scene picker is directly below the script and video controls');
      assert(picker.y+picker.height<recovery.y,'Scene picker is above recording recovery');
      assert(picker.height>=44&&picker.height<=76&&picker.x>=0&&picker.x+picker.width<=width+1,'Collapsed catalog is compact and touch-friendly');
      await catalogSummary.click();
      await p.locator('#rtrnSceneSearch').fill('executive office meeting');
      assert(await p.locator('#sceneList [data-scene="headshots-executive-office-meeting"]').isVisible(),'Docked catalog retains search and all scenes');
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Open scene catalog does not overflow');
      await p.locator('#rtrnSceneSearch').fill('');
      await catalogSummary.click();
    }
    await p.evaluate(()=>document.body.classList.add('output-mode'));assert(!(await catalog.isVisible()),'Scene selection stays out of clean program output');await p.evaluate(()=>document.body.classList.remove('output-mode'));
    console.log('Docked scene catalog: compact placement before recovery, phone/desktop search, clean output passed.');
    const quickScenes=p.locator('#rtrnQuickSceneSwitch'),quickChoice=p.locator('#rtrnQuickSceneSelect'),quickBack=p.locator('#rtrnQuickScenePrevious'),quickStar=p.locator('#rtrnQuickSceneFavorite');
    assert(!await quickScenes.evaluate(el=>el.open),'Quick scene switch starts collapsed');
    await quickScenes.locator('summary').click();
    await p.evaluate(()=>pickScene('headshots-executive-office-meeting'));
    await quickStar.click();assert.equal(await quickStar.getAttribute('aria-pressed'),'true');
    assert.equal(await p.locator('#sceneList [data-scene="headshots-executive-office-meeting"]').locator('xpath=..').locator('.scene-favorite').getAttribute('aria-pressed'),'true','Quick favorite updates the scene library');
    await p.evaluate(()=>pickScene('headshots-monday-office-meeting'));
    assert.equal(await quickChoice.locator('optgroup[label="★ Favorites"] option[value="headshots-executive-office-meeting"]').count(),1);
    await quickChoice.selectOption('headshots-executive-office-meeting');
    assert.match(await p.locator('#sceneStatus').textContent(),/Executive Office Meeting/);
    await quickBack.click();assert.match(await p.locator('#sceneStatus').textContent(),/Monday Morning Office Meeting/);
    assert.equal(await quickChoice.locator('option[value="headshots-executive-office-meeting"]').count(),1,'A favorite never duplicates a recent choice');
    await p.reload();
    await quickScenes.locator('summary').click();
    assert.equal(await quickChoice.locator('option[value="headshots-executive-office-meeting"]').count(),1,'Previous scene and favorites survive reload');
    await quickBack.click();assert.match(await p.locator('#sceneStatus').textContent(),/Executive Office Meeting/);
    await quickStar.click();assert.equal(await quickStar.getAttribute('aria-pressed'),'false');
    await quickBack.click();
    assert.equal(await quickChoice.locator('optgroup[label="Recently used"] option[value="headshots-executive-office-meeting"]').count(),1,'Unfavoriting leaves the recent entry available');
    for(const [width,height] of [[390,844],[1440,900]]){
      await p.setViewportSize({width,height});
      for(const control of [quickChoice,quickBack,quickStar]){
        const b=await control.boundingBox();assert(b&&b.height>=44&&b.x>=0&&b.x+b.width<=width+1,'Quick scene switch fits the display');
      }
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Quick scene switch does not overflow');
    }
    await p.evaluate(()=>document.body.classList.add('output-mode'));assert(!await quickScenes.isVisible(),'Private scene shortcuts are excluded from clean program output');await p.evaluate(()=>document.body.classList.remove('output-mode'));
    assert.deepEqual(errors,[],'No quick scene switch runtime errors');
    console.log('Quick scene switch: favorites, recent choices, previous scene, persistence, mobile layout and clean output passed.');
    const fx=p.locator('#rtrnQuickFX'),fxChoice=p.locator('#rtrnQuickFXSelect'),fxPlay=p.locator('#rtrnQuickFXPlay'),fxStop=p.locator('#rtrnQuickFXStop');
    assert(await fx.evaluate(el=>Boolean(el.closest('#rtrnMusicControls'))),'Quick FX are in the Music & sound section');
    assert.deepEqual(await fxChoice.locator('option').evaluateAll(nodes=>nodes.map(n=>n.value)),await p.locator('#soundLabEffect option').evaluateAll(nodes=>nodes.map(n=>n.value)));
    assert.equal(await fxChoice.locator('option').count(),13);
    for(const [width,height] of [[390,844],[1440,900]]){
      await p.setViewportSize({width,height});
      const row=await fx.boundingBox(),script=await dock.boundingBox();
      assert(row&&script&&row.height<=58&&row.y+row.height<=script.y+1,'Quick FX remain compact and above the script');
      for(const control of [fxChoice,fxPlay,fxStop]){
        const b=await control.boundingBox();assert(b&&b.height>=44&&b.x>=0&&b.x+b.width<=width+1,'Quick FX controls fit the display');
      }
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Quick FX do not overflow');
    }
    await p.evaluate(()=>setState({soundEnabled:false}));
    const fxScene=await p.locator('#sceneStatus').textContent(),fxHeadline=await p.locator('#headlinePreview').textContent();
    await fxStop.click();
    await fxChoice.selectOption('news');
    assert(!await p.locator('#newsFlash').evaluate(el=>el.classList.contains('active')),'Selecting alone does not trigger an effect');
    await fxPlay.click();
    assert(await p.locator('#newsFlash').evaluate(el=>el.classList.contains('active')),'Quick play triggers the existing visual');
    assert.equal(await p.locator('#sceneStatus').textContent(),fxScene);
    assert.equal(await p.locator('#headlinePreview').textContent(),fxHeadline);
    await fxStop.click();
    assert(!await p.locator('#newsFlash').evaluate(el=>el.classList.contains('active')),'Quick stop clears visuals');
    await fxChoice.selectOption('birds');await fxPlay.click();
    assert.equal(await p.locator('#birdsEffectButton').getAttribute('aria-pressed'),'true');
    await fxStop.click();assert.equal(await p.locator('#birdsEffectButton').getAttribute('aria-pressed'),'false');
    await fxChoice.selectOption('clap');await p.reload();
    assert.equal(await fxChoice.inputValue(),'clap','Quick effect choice survives reload');
    await p.evaluate(()=>document.body.classList.add('output-mode'));
    assert(!(await fx.isVisible()),'Quick effect controls are excluded from clean output');
    await p.evaluate(()=>document.body.classList.remove('output-mode'));
    assert.deepEqual(errors,[],'No quick FX runtime errors');
    console.log('Quick sound effects: shared catalog, compact layout, play/stop, scene preservation, persistence and clean output passed.');
    const character=p.locator('#rtrnCharacterVoice'),role=p.locator('#rtrnCharacterSeat'),preset=p.locator('#rtrnCharacterPreset');
    assert(await character.evaluate(el=>Boolean(el.closest('#rtrnMicControls'))),'Character voices are in Microphone & voice');
    assert.equal(await role.locator('option').count(),6);
    assert.equal(await preset.locator('option').count(),8);
    assert.equal(await preset.inputValue(),'normal');
    await preset.selectOption('deep');
    await role.selectOption('2');assert.equal(await preset.inputValue(),'normal');
    await preset.selectOption('chipmunk');
    await role.selectOption('1');assert.equal(await preset.inputValue(),'deep');
    await role.selectOption('6');await preset.selectOption('robot');
    await p.reload();
    assert.equal(await role.inputValue(),'6');assert.equal(await preset.inputValue(),'robot');
    await role.selectOption('2');assert.equal(await preset.inputValue(),'chipmunk');
    for(const [width,height] of [[390,844],[1440,900]]){
      await p.setViewportSize({width,height});
      const row=await character.boundingBox(),script=await dock.boundingBox();
      assert(row&&script&&row.height<=58&&row.y+row.height<=script.y+1,'Character voices stay compact under video');
      for(const control of [role,preset]){
        const b=await control.boundingBox();
        assert(b&&b.height>=44&&b.x>=0&&b.x+b.width<=width+1,'Character control fits the display');
      }
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Character row does not overflow');
    }
    await p.evaluate(()=>document.body.classList.add('output-mode'));assert(!(await character.isVisible()));
    await p.evaluate(()=>document.body.classList.remove('output-mode'));
    assert.deepEqual(errors,[],'No character role control errors');
    console.log('Character voices: six independent role settings, persistence, normal defaults, compact layout and clean output passed.');
    const director=p.locator('#rtrnDirectorPanel'),directorToggle=p.locator('#rtrnDirectorToggle');
    const stageShell=p.locator('#rtrnDirectorLayout > .stage-shell');
    const tab=name=>director.locator('[data-director-tab="'+name+'"]');
    assert(await director.isHidden(),'Large video remains the default');
    await p.setViewportSize({width:1440,height:900});
    const closedWidth=(await stageShell.boundingBox()).width;
    await directorToggle.click();
    assert.equal(await directorToggle.getAttribute('aria-expanded'),'true');
    assert(await director.isVisible());
    const side=await director.boundingBox(),stageBox=await stageShell.boundingBox();
    assert(side&&stageBox&&side.x>=stageBox.x+stageBox.width-1,'Desktop panel sits beside the video without covering it');
    const directorRecording=await p.locator('#rtrnCameraControls').boundingBox();
    assert(directorRecording&&directorRecording.y-stageBox.y-stageBox.height<=3,'Desktop director does not push recording controls away from the preview');
    assert(await p.locator('#rtrnDirectorMusic #rtrnShowMusic').isVisible(),'Actual saved-song and ordered-queue controls are docked');
    assert(await director.locator('#rtrnRoomMusic').isVisible(),'Guest music switch is always reachable');
    const roomSwitch=director.locator('#rtrnRoomMusic');
    assert.equal(await roomSwitch.getAttribute('aria-pressed'),'true');
    await roomSwitch.click();assert.equal(await roomSwitch.getAttribute('aria-pressed'),'false');await roomSwitch.click();
    await tab('script').click();
    assert(await director.locator('#scriptText').isVisible(),'Private reading script opens inside director panel');
    await director.locator('#scriptText').fill('Episode director notes stay saved while docking.');
    await tab('lighting').click();
    assert(await director.locator('#rtrnStageDirector').isVisible());
    assert(await director.locator('#rtrnSeatLightSelect').isVisible(),'All-seat and individual-seat lighting are reachable');
    await tab('effects').click();
    assert(await director.locator('#rtrnQuickFXSelect').isVisible());
    await p.evaluate(()=>setState({soundEnabled:false}));
    await director.locator('[data-director-fx="laugh"]').click();
    assert(await p.locator('#reactionVisual').evaluate(el=>el.classList.contains('active')));
    await director.locator('#rtrnDirectorStopFX').click();
    assert(!await p.locator('#reactionVisual').evaluate(el=>el.classList.contains('active')));
    await p.evaluate(()=>window.RTRNOpenMusicCue());
    assert(await director.locator('#rtrnMusicCueTrack').isVisible(),'Existing Music shortcut selects the Music tab');
    await p.setViewportSize({width:390,height:844});
    const mobileSide=await director.boundingBox(),mobileStage=await stageShell.boundingBox();
    assert(mobileSide&&mobileStage&&mobileSide.y>=mobileStage.y+mobileStage.height-1,'Phone panel goes below the preview');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Director panel fits the phone');
    await p.evaluate(()=>document.body.classList.add('output-mode'));
    assert(await director.isHidden(),'Private console stays out of program output');
    await p.evaluate(()=>document.body.classList.remove('output-mode'));
    await director.locator('#rtrnDirectorClose').click();
    assert(await director.isHidden());
    assert(await p.locator('#rtrnQuickFX').evaluate(el=>Boolean(el.closest('#rtrnMusicControls'))));
    assert(await p.locator('#rtrnScriptDock').evaluate(el=>el.parentElement.classList.contains('rtrn-record-top')));
    assert(await p.locator('#rtrnShowMusic').evaluate(el=>Boolean(el.closest('#rtrnMusicControls'))));
    await p.setViewportSize({width:1440,height:900});
    assert(Math.abs((await stageShell.boundingBox()).width-closedWidth)<2,'Closing restores full stage width');
    await p.locator('#prompterButton').click();
    assert.equal(await p.locator('#scriptText').inputValue(),'Episode director notes stay saved while docking.');
    await p.locator('#closeScript').click();
    assert.deepEqual(errors,[],'No director console runtime errors');
    console.log('Live Director console: dock/restore controls, desktop and phone, music switch, script, FX, lighting and clean output passed.');
    // Creator Spotlight has a measured tabletop and two dedicated seats, not
    // the generic corner-camera layout.
    await p.evaluate(()=>pickScene('music'));
    const measureDesk=()=>p.evaluate(()=>{
      const stage=document.getElementById('stage').getBoundingClientRect();
      return ['cameraBox','rtrnSecondBox'].map(id=>{
        const e=document.getElementById(id),b=e.getBoundingClientRect();
        return {x:(b.left-stage.left)/stage.width*100,y:(b.top-stage.top)/stage.height*100,w:b.width/stage.width*100,h:b.height/stage.height*100,visible:!e.hidden&&b.width>0};
      });
    });
    const closeTo=(actual,expected,msg)=>assert(Math.abs(actual-expected)<1,msg+': '+actual+' vs '+expected);
    for(const [width,height] of [[1440,900],[390,844]]){
      await p.setViewportSize({width,height});
      await p.locator('#rtrnSeatQuick').selectOption('2');
      const [host,guest]=await measureDesk();
      for(const [seat,x] of [[host,29.5],[guest,50.5]]){
        assert(seat.visible);closeTo(seat.x,x,'Creator Spotlight fitted horizontal position');
        closeTo(seat.w,20,'Creator Spotlight two-seat width');
        assert(seat.y+seat.h<=63.3&&seat.h>=25,'Both seats sit above the tabletop');
      }
      assert(host.x+host.w<guest.x,'Host and guest are distinct on the desktop');
      await p.locator('#rtrnSeatQuick').selectOption('1');
      const [solo,hiddenGuest]=await measureDesk();
      assert(!hiddenGuest.visible,'Solo hides unused guest seat');
      closeTo(solo.x+solo.w/2,50,'Solo host is centered on desk');
      assert(solo.w>host.w&&solo.h>host.h&&solo.y+solo.h<=63.3,'Solo is larger without covering the desk');
      await p.locator('#rtrnSeatQuick').selectOption('2');
    }
    await p.setViewportSize({width:1440,height:900});
    await p.locator('#rtrnDirectorToggle').click();
    const [dockedHost,dockedGuest]=await measureDesk();
    closeTo(dockedHost.x,29.5,'Host stays fitted with Director panel open');
    closeTo(dockedGuest.x,50.5,'Guest stays fitted with Director panel open');
    await p.locator('#rtrnDirectorClose').click();
    assert.deepEqual(errors,[],'No Creator Spotlight geometry errors');
    console.log('Creator Spotlight: measured desktop, phone, larger centered solo and Director panel alignment passed.');
  }finally{await boxContext.close();}
  // Stage Director has its own disposable context and uses a synthetic solid camera frame.
  const lightContext=await browser.newContext({viewport:{width:1440,height:900},acceptDownloads:true});
  try{
    const p=await lightContext.newPage();
    const lightErrors=[];p.on('pageerror',e=>lightErrors.push(e.message));
    await p.addInitScript(()=>{
      const capture=HTMLCanvasElement.prototype.captureStream;
      HTMLCanvasElement.prototype.captureStream=function(...args){
        if(this.width>=1280&&this.height>=720)window.__rtrnLightingCanvas=this;
        return capture.apply(this,args);
      };
    });
    await p.goto(url);
    await p.locator('#rtrnRecordQuick').waitFor({state:'visible'});
    await p.evaluate(()=>pickScene('cozy-2'));
    await p.waitForFunction(()=>document.getElementById('stageBackgroundImage').complete&&document.getElementById('stageBackgroundImage').naturalWidth>0);
    await p.locator('#rtrnStageDirectorQuick').click();
    assert(await p.locator('#rtrnStageDirector').isVisible());
    assert.equal(await p.locator('#rtrnBackdropLight').textContent(),'50');
    assert.equal(await p.locator('#rtrnVideoLight').textContent(),'50');
    await p.locator('#rtrnCameraQuick').click();
    await p.waitForFunction(()=>document.getElementById('cameraVideo').readyState>=2&&document.getElementById('cameraVideo').videoWidth>0);
    await p.evaluate(async()=>{
      const c=document.createElement('canvas');c.width=320;c.height=240;
      const ctx=c.getContext('2d'),stream=c.captureStream(15);ctx.fillStyle='rgb(80,80,80)';ctx.fillRect(0,0,c.width,c.height);stream.getVideoTracks()[0].requestFrame?.();
      const timer=setInterval(()=>ctx.fillRect(0,0,c.width,c.height),66);window.__rtrnLightingFixture={c,stream,timer};
      const video=document.getElementById('cameraVideo');video.srcObject=stream;await video.play();
      window.__rtrnLightingSample=(kind)=>{
        const canvas=window.__rtrnLightingCanvas;if(!canvas)return null;
        const ctx=canvas.getContext('2d');let x=24,y=170,w=56,h=40;
        if(kind==='host'){
          const stage=document.getElementById('stage').getBoundingClientRect(),box=document.getElementById('cameraBox').getBoundingClientRect();
          x=Math.round((box.left+box.width/2-stage.left)*canvas.width/stage.width)-4;
          y=Math.round((box.top+box.height/2-stage.top)*canvas.height/stage.height)-4;w=h=8;
        }
        const data=ctx.getImageData(x,y,w,h).data;let avg=0;
        for(let i=0;i<data.length;i+=4)avg+=(data[i]+data[i+1]+data[i+2])/3;
        return avg/(data.length/4);
      };
    });
    await p.locator('#rtrnRecordQuick').click();
    await p.waitForFunction(()=>window.__rtrnLightingCanvas&&window.__rtrnLightingSample('host')>65&&window.__rtrnLightingSample('host')<95,null,{timeout:15000});
    const neutral=await p.evaluate(()=>({scene:window.__rtrnLightingSample('scene'),host:window.__rtrnLightingSample('host')}));
    await p.locator('#rtrnBackdropLightPlus').click();
    assert.equal(await p.locator('#rtrnBackdropLight').textContent(),'55');
    assert.equal(await p.locator('#rtrnBackdropLightSlider').inputValue(),'55');
    await p.locator('#rtrnBackdropLightSlider').fill('100');
    assert.equal(await p.locator('#rtrnBackdropLight').textContent(),'100');
    assert(await p.locator('#rtrnBackdropLightPlus').isDisabled());
    assert.equal(await p.locator('#rtrnVideoLight').textContent(),'50');
    assert.equal(await p.locator('#stageBackgroundImage').evaluate(e=>getComputedStyle(e).filter),'contrast(0.82) brightness(2.4)');
    assert.equal(await p.locator('#rtrnOriginalDesk').evaluate(e=>getComputedStyle(e).filter),'contrast(0.82) brightness(2.4)');
    await p.waitForFunction(base=>window.__rtrnLightingSample('scene')>base+10,neutral.scene);
    const litBackdrop=await p.evaluate(()=>({scene:window.__rtrnLightingSample('scene'),host:window.__rtrnLightingSample('host')}));
    assert(Math.abs(litBackdrop.host-neutral.host)<5,'Backdrop brightness leaves the camera pixels unchanged');
    await p.locator('#rtrnVideoLightPlus').click();
    assert.equal(await p.locator('#rtrnVideoLight').textContent(),'55');
    assert.equal(await p.locator('#rtrnVideoLightSlider').inputValue(),'55');
    // The expanded range is already brighter at 75 than the previous maximum.
    await p.locator('#rtrnVideoLightSlider').fill('75');
    assert.equal(await p.locator('#cameraVideo').evaluate(e=>getComputedStyle(e).filter),'contrast(0.91) brightness(1.75)');
    await p.waitForFunction(base=>window.__rtrnLightingSample('host')>base+55,neutral.host);
    await p.locator('#rtrnVideoLightSlider').fill('100');
    assert.equal(await p.locator('#rtrnVideoLight').textContent(),'100');
    assert(await p.locator('#rtrnVideoLightPlus').isDisabled(),'Maximum level cannot be exceeded');
    assert.equal(await p.locator('#cameraVideo').evaluate(e=>getComputedStyle(e).filter),'contrast(0.82) brightness(2.5)');
    assert.equal(await p.locator('#cameraCanvas').evaluate(e=>getComputedStyle(e).filter),'contrast(0.82) brightness(2.5)');
    assert.equal(await p.locator('#rtrnRemoteGuestVideo').evaluate(e=>getComputedStyle(e).filter),'contrast(0.82) brightness(2.5)');
    await p.waitForFunction(base=>window.__rtrnLightingSample('host')>base+100,neutral.host);
    assert(Math.abs((await p.evaluate(()=>window.__rtrnLightingSample('scene')))-litBackdrop.scene)<5,'Camera brightness leaves backdrop pixels unchanged');
    // The quick seat editor must affect only its selected seat in preview and the actual recorder canvas.
    const seatLight=p.locator('#rtrnSeatLightSelect'),seatSlider=p.locator('#rtrnSeatLightSlider'),seatResult=p.locator('#rtrnSeatLightLevel');
    const seatFold=p.locator('#rtrnSeatLightFold'),seatSummary=seatFold.locator(':scope > summary');
    assert(!await seatLight.isVisible(),'Brightness starts collapsed to keep camera controls compact');
    assert(await seatSummary.isVisible(),'Brightness section remains within reach');
    await seatSummary.click();assert(await seatLight.isVisible());

    await seatLight.selectOption('2');await seatSlider.fill('1');
    assert.equal(await p.locator('#rtrnSecondVideo').evaluate(e=>getComputedStyle(e).filter),'brightness(0.5)');
    assert.equal(await p.locator('#rtrnRemoteGuestVideo').evaluate(e=>getComputedStyle(e).filter),'brightness(0.5)');
    assert.equal(await p.locator('#cameraVideo').evaluate(e=>getComputedStyle(e).filter),'contrast(0.82) brightness(2.5)');
    await seatLight.selectOption('1');assert.equal(await seatResult.textContent(),'100');
    await p.locator('#rtrnSeatLightReset').click();assert.equal(await seatResult.textContent(),'50');
    await p.waitForFunction(base=>Math.abs(window.__rtrnLightingSample('host')-base)<5,neutral.host);
    assert.equal(await p.locator('#rtrnSecondVideo').evaluate(e=>getComputedStyle(e).filter),'brightness(0.5)');
    await p.locator('#rtrnVideoLightMinus').click();await p.locator('#rtrnVideoLightPlus').click();
    assert.equal(await p.locator('#rtrnSecondVideo').evaluate(e=>getComputedStyle(e).filter),'contrast(0.82) brightness(2.5)','All-seat control resets individual overrides');

    await p.locator('#rtrnStopRecordQuick').click();
    await p.waitForFunction(()=>document.getElementById('rtrnSaveFeedback').textContent.includes('Show saved in this browser'),null,{timeout:20000});
    await p.evaluate(()=>{clearInterval(window.__rtrnLightingFixture?.timer);window.__rtrnLightingFixture?.stream.getTracks().forEach(t=>t.stop())});
    await p.reload();
    await p.locator('#rtrnStageDirectorQuick').click();
    assert.equal(await p.locator('#rtrnBackdropLight').textContent(),'100');
    assert.equal(await p.locator('#rtrnVideoLight').textContent(),'100');
    const out=await lightContext.newPage();await out.goto(url+'?output=1');
    assert.equal(await out.locator('#stageBackgroundImage').evaluate(e=>getComputedStyle(e).filter),'contrast(0.82) brightness(2.4)');
    await p.locator('#rtrnLightReset').click();
    await out.waitForFunction(()=>getComputedStyle(document.getElementById('stageBackgroundImage')).filter==='none');
    assert.equal(await p.locator('#cameraVideo').evaluate(e=>getComputedStyle(e).filter),'none');
    await out.close();
    assert.equal(await p.locator('#rtrnVideoLight').textContent(),'50');
    assert.equal(await p.locator('#rtrnBackdropLight').textContent(),'50');
    // Legacy 160% settings migrate to a compatible level within the expanded scale.
    await p.evaluate(()=>{const data=JSON.parse(localStorage.getItem('rtrn-v1')||'{}');delete data.stageVideoBrightnessLevel;delete data.stageBackdropBrightnessLevel;data.stageVideoBrightness=160;data.stageBackdropBrightness=160;localStorage.setItem('rtrn-v1',JSON.stringify(data))});
    await p.reload();await p.locator('#rtrnStageDirectorQuick').click();
    assert.equal(await p.locator('#rtrnVideoLight').textContent(),'70');
    assert.equal(await p.locator('#cameraVideo').evaluate(e=>getComputedStyle(e).filter),'contrast(0.93) brightness(1.6)');
    assert.equal(await p.locator('#rtrnBackdropLight').textContent(),'71');
    await p.locator('#rtrnVideoLightSlider').fill('1');
    assert.equal(await p.locator('#rtrnVideoLight').textContent(),'1');
    assert(await p.locator('#rtrnVideoLightMinus').isDisabled());
    assert.equal(await p.locator('#cameraVideo').evaluate(e=>getComputedStyle(e).filter),'brightness(0.5)');
    assert.equal(await p.locator('#rtrnBackdropLight').textContent(),'71');
    await p.locator('#rtrnBackdropLightSlider').fill('1');
    assert.equal(await p.locator('#rtrnBackdropLight').textContent(),'1');
    assert.equal(await p.locator('#stageBackgroundImage').evaluate(e=>getComputedStyle(e).filter),'brightness(0.75)');
    assert.equal(await p.locator('#cameraVideo').evaluate(e=>getComputedStyle(e).filter),'brightness(0.5)');
    assert(await p.locator('#rtrnBackdropLightMinus').isDisabled());
    await p.locator('#rtrnLightReset').click();
    assert.equal(await p.locator('#rtrnBackdropLight').textContent(),'50');
    assert.equal(await p.locator('#rtrnVideoLight').textContent(),'50');
    await p.setViewportSize({width:390,height:844});
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Stage Director open on phone does not overflow');
    // All six seat controls are independent, survive a scene change/reload, and sync to clean output.
    const filters=['#cameraVideo','#rtrnSecondVideo','#rtrnSeatVideo3','#rtrnSeatVideo4','#rtrnSeatVideo5','#rtrnSeatVideo6'];
    const quick=p.locator('#rtrnSeatLightSelect');
    assert(!await quick.isVisible(),'Brightness remains collapsed on a fresh load');
    await seatSummary.click();assert(await quick.isVisible());

    assert.equal(await quick.locator('option').count(),6);
    for(const [seat,level] of [[1,60],[2,70],[3,80],[4,90],[5,100],[6,55]]){
      await quick.selectOption(String(seat));
      await p.locator('#rtrnSeatLightSlider').fill(String(level));
      assert.equal(await p.locator('#rtrnSeatLightLevel').textContent(),String(level));
    }
    const expected=['contrast(0.96) brightness(1.3)','contrast(0.93) brightness(1.6)','contrast(0.89) brightness(1.9)','contrast(0.86) brightness(2.2)','contrast(0.82) brightness(2.5)','contrast(0.98) brightness(1.15)'];
    const checkFilters=async page=>{for(let i=0;i<6;i++)assert.equal(await page.locator(filters[i]).evaluate(e=>getComputedStyle(e).filter),expected[i],'Individual filter seat '+(i+1));};
    await checkFilters(p);
    await p.evaluate(()=>pickScene('medieval-round-table'));await chooseAllSeats(p);await checkFilters(p);
    await p.locator('#rtrnBackdropLightPlus').click();await checkFilters(p);
    await p.reload();await checkFilters(p);
    assert(!await quick.isVisible(),'A reload keeps the compact section closed');
    await seatSummary.click();assert(await quick.isVisible());

    const seatOutput=await lightContext.newPage();await seatOutput.goto(url+'?output=1');await checkFilters(seatOutput);
    await quick.selectOption('5');assert.equal(await p.locator('#rtrnSeatLightLevel').textContent(),'100');
    assert(await p.locator('#rtrnSeatLightPlus').isDisabled());
    await p.locator('#rtrnSeatLightReset').click();
    await seatOutput.waitForFunction(()=>getComputedStyle(document.getElementById('rtrnSeatVideo5')).filter==='none');
    for(const i of [0,1,2,3,5])assert.equal(await p.locator(filters[i]).evaluate(e=>getComputedStyle(e).filter),expected[i]);
    assert(!await seatOutput.locator('#rtrnSeatLightFold').isVisible(),'Seat lighting control stays out of broadcast');
    await seatOutput.close();
    for(const control of ['#rtrnSeatLightSelect','#rtrnSeatLightMinus','#rtrnSeatLightPlus','#rtrnSeatLightReset']){
      const box=await p.locator(control).boundingBox();assert(box&&box.height>=44&&box.x>=0&&box.x+box.width<=391,'Touch control fits phone');
    }
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Seat lighting fits phone');
    await seatSummary.click();
    assert(!await quick.isVisible(),'Closing the brightness section hides all seat controls');
    assert(await seatSummary.isVisible());
    await seatSummary.click();
    assert.equal(await quick.inputValue(),'5','Closing the panel does not change the selected seat');
    assert.equal(await p.locator('#rtrnSeatLightLevel').textContent(),'50','Closing the panel does not reset brightness');
    await seatSummary.click();


    assert.deepEqual(lightErrors,[],'No Stage Director page errors');
    console.log('Stage Director: 1–100 levels, normal 50, expanded exposure and shadow lift, 240% backdrop / 250% camera maximum, legacy migration, independent recording brightness, reset, output sync and phone layout passed.');
  }finally{await lightContext.close()}

  // New Fast Food sets use measured, adjustable video boxes in Solo and Guest modes.
  const foodContext=await browser.newContext({viewport:{width:1440,height:900}});
  try {
    const page=await foodContext.newPage(),foodErrors=[];
    page.on('pageerror',e=>foodErrors.push(e.message));
    await page.goto(url);
    await page.locator('#rtrnRecordQuick').waitFor({state:'visible'});
    const foodExpected={"crispy-chicken-counter":{"oneX":8.5,"oneY":27.4,"oneSize":22,"oneHeight":24,"twoX":69.5,"twoY":27.4,"twoSize":22,"twoHeight":24},"sub-sandwich-shop":{"oneX":6.5,"oneY":27,"oneSize":23,"oneHeight":24.5,"twoX":70,"twoY":27,"twoSize":23,"twoHeight":24.5},"donut-breakfast-shop":{"oneX":13,"oneY":25,"oneSize":22,"oneHeight":23,"twoX":67.5,"twoY":25,"twoSize":22,"twoHeight":23},"coffee-drive-thru":{"oneX":10.5,"oneY":34.5,"oneSize":24.5,"oneHeight":26.5,"twoX":81.2,"twoY":49.7,"twoSize":15,"twoHeight":13.5},"pizza-slice-counter":{"oneX":10.5,"oneY":21.5,"oneSize":22,"oneHeight":28,"twoX":69,"twoY":21.5,"twoSize":22,"twoHeight":28},"fish-and-chips-counter":{"oneX":7.5,"oneY":33.5,"oneSize":22.5,"oneHeight":26,"twoX":70,"twoY":33.5,"twoSize":22.5,"twoHeight":26},"burrito-food-truck":{"oneX":12,"oneY":35.5,"oneSize":27.5,"oneHeight":23,"twoX":60.5,"twoY":35.5,"twoSize":26,"twoHeight":23},"breakfast-drive-thru":{"oneX":14,"oneY":35.5,"oneSize":30,"oneHeight":23.5,"twoX":76,"twoY":50,"twoSize":12.3,"twoHeight":11},"noodle-takeout-counter":{"oneX":10.7,"oneY":27.5,"oneSize":23,"oneHeight":25,"twoX":66.5,"twoY":27.5,"twoSize":23,"twoHeight":25},"pretzel-mall-kiosk":{"oneX":16.5,"oneY":33,"oneSize":21.5,"oneHeight":25,"twoX":60.5,"twoY":33,"twoSize":21.5,"twoHeight":25}};
    async function checkFoodSeats(expected,duo=true){
      const actual=await page.evaluate(()=>{
        const stage=document.getElementById('stage').getBoundingClientRect();
        return ['cameraBox','rtrnSecondBox'].map(id=>{
          const node=document.getElementById(id),r=node.getBoundingClientRect();
          return {x:100*(r.left-stage.left)/stage.width,y:100*(r.top-stage.top)/stage.height,w:100*r.width/stage.width,h:100*r.height/stage.height,visible:!node.hidden&&r.width>0&&r.height>0};
        });
      });
      assert(actual[0].visible,'Host box stays visible');
      assert.equal(actual[1].visible,duo,'Guest follows Solo/Guest selector');
      for(const [i,key] of ['one','two'].entries()){
        if(i===1&&!duo)continue;
        const box=actual[i],baseWidth=expected[key+'Size'],baseHeight=expected[key+'Height'];
        // Standard seated studios intentionally enlarge the host in Solo mode.
        // In duo, both frames must return to the exact fitted counter/car positions.
        const wanted=duo?[expected[key+'X'],expected[key+'Y'],baseWidth,baseHeight]:[
          Math.max(0,expected.oneX-baseWidth*.25),Math.max(0,expected.oneY-baseHeight*.4),
          baseWidth*1.5,baseHeight*1.8
        ];
        for(const [j,k] of ['x','y','w','h'].entries())assert(Math.abs(box[k]-wanted[j])<1.2,'Fitted food camera geometry '+key+' '+k+' '+JSON.stringify(box));
      }
      if(duo)assert(actual[0].x+actual[0].w<actual[1].x,'Food cameras are separate');
    }
    for(const [id,expected] of Object.entries(foodExpected)){
      await page.evaluate(id=>pickScene(id),id);
      await page.waitForFunction(id=>{const image=document.getElementById('stageBackgroundImage');return image.src.endsWith(id+'.png')&&image.complete&&image.naturalWidth>=1200&&window.RTRNSeatCount()===2},id);
      assert.equal(await page.locator('#rtrnSeatQuick').inputValue(),'2','Food scene opens in two-seat mode');
      await checkFoodSeats(expected);
      await page.locator('#rtrnSeatQuick').selectOption('1');
      await checkFoodSeats(expected,false);
      await page.locator('#rtrnSeatQuick').selectOption('2');
      await page.setViewportSize({width:390,height:844});
      await checkFoodSeats(expected);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Phone studio stays within the screen');
      await page.setViewportSize({width:1440,height:900});
    }
    assert.deepEqual(foodErrors,[],'No Fast Food runtime errors');
    console.log('Ten new Fast Food sets: artwork, fitted two-seat placements, larger Solo host, restored Guest and phone layout passed.');
  }finally{await foodContext.close();}

  // Head Shots: all measured face openings keep their aspect and placement in Solo and on phones.
  const headContext=await browser.newContext({viewport:{width:1440,height:900}});
  try{
    const p=await headContext.newPage(),errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.addInitScript(()=>{
      // A rendered canvas frame appears before MediaRecorder has encoded a chunk.
      // Track actual video data to avoid stopping before the encoder has started.
      window.__headShotEncodedBytes=0;
      const start=MediaRecorder.prototype.start;
      MediaRecorder.prototype.start=function(...args){
        this.addEventListener('dataavailable',event=>{window.__headShotEncodedBytes+=event.data?.size||0});
        return start.apply(this,args);
      };
      const capture=HTMLCanvasElement.prototype.captureStream;
      HTMLCanvasElement.prototype.captureStream=function(...args){
        if(this.width>=1280&&this.height>=720)window.__headShotRecorder=this;
        return capture.apply(this,args);
      };
    });
    await p.goto(url);
    await p.locator('#rtrnRecordQuick').waitFor({state:'visible'});
    const expected={"headshots-space-crew":[{"x":45.185,"y":16.1,"size":9.51,"height":22.742},{"x":5.772,"y":15.994,"size":9.51,"height":22.848},{"x":25.628,"y":16.1,"size":9.569,"height":22.742},{"x":64.803,"y":16.1,"size":9.569,"height":22.742},{"x":84.599,"y":16.1,"size":9.569,"height":22.742}],"headshots-western-posse":[{"x":45.724,"y":16.844,"size":8.433,"height":20.404},{"x":6.31,"y":17.269,"size":8.433,"height":20.085},{"x":26.286,"y":18.119,"size":8.433,"height":20.191},{"x":64.922,"y":18.119,"size":8.493,"height":20.191},{"x":84.958,"y":18.119,"size":8.433,"height":20.085}],"headshots-royal-court":[{"x":45.724,"y":17.375,"size":8.493,"height":20.935},{"x":6.011,"y":16.738,"size":8.612,"height":21.148},{"x":25.927,"y":16.631,"size":8.553,"height":21.148},{"x":65.341,"y":16.738,"size":8.553,"height":21.041},{"x":85.257,"y":16.738,"size":8.612,"height":21.148}],"headshots-disco-crew":[{"x":45.604,"y":16.312,"size":8.493,"height":20.829},{"x":6.788,"y":16.631,"size":8.493,"height":20.829},{"x":26.166,"y":16.525,"size":8.553,"height":20.829},{"x":65.042,"y":16.631,"size":8.493,"height":20.723},{"x":84.719,"y":16.525,"size":8.433,"height":20.829}],"headshots-backyard-bbq":[{"x":46.98,"y":11.318,"size":6.459,"height":18.385},{"x":8.283,"y":13.231,"size":6.639,"height":19.129},{"x":26.585,"y":7.279,"size":6.34,"height":18.278},{"x":65.999,"y":13.762,"size":6.639,"height":19.022},{"x":84.36,"y":12.699,"size":6.639,"height":19.129}],"headshots-beach-boardwalk":[{"x":46.262,"y":12.912,"size":6.878,"height":17.322},{"x":7.267,"y":12.38,"size":6.579,"height":17.428},{"x":26.884,"y":14.612,"size":6.4,"height":17.003},{"x":65.58,"y":14.293,"size":6.579,"height":17.535},{"x":85.855,"y":14.506,"size":6.34,"height":17.216}],"headshots-scooter-grand-prix":[{"x":47.219,"y":17.694,"size":5.981,"height":13.284},{"x":8.164,"y":15.781,"size":6.1,"height":14.24},{"x":27.721,"y":17.056,"size":5.921,"height":13.496},{"x":66.717,"y":16.738,"size":6.041,"height":13.815},{"x":85.736,"y":16.312,"size":5.921,"height":13.603}],"headshots-beach-glam":[{"x":47.039,"y":11.743,"size":6.16,"height":16.259},{"x":9.36,"y":11.955,"size":6.28,"height":16.472},{"x":28.379,"y":7.173,"size":6.519,"height":16.578},{"x":65.042,"y":6.642,"size":6.28,"height":16.259},{"x":85.676,"y":13.124,"size":6.22,"height":16.259}],"headshots-muscle-beach":[{"x":45.185,"y":9.83,"size":6.041,"height":15.303},{"x":8.822,"y":14.293,"size":5.921,"height":15.09},{"x":23.056,"y":12.487,"size":5.801,"height":14.878},{"x":67.135,"y":18.119,"size":5.562,"height":13.921},{"x":83.463,"y":11.424,"size":5.921,"height":14.878}],"headshots-backwoods-comedy":[{"x":45.724,"y":15.675,"size":7.117,"height":17.853},{"x":10.975,"y":21.413,"size":6.639,"height":16.684},{"x":27.004,"y":17.694,"size":6.459,"height":16.153},{"x":65.461,"y":21.626,"size":6.459,"height":15.197},{"x":82.984,"y":20.882,"size":6.818,"height":17.322}],"headshots-gothic-vampires":[{"x":45.903,"y":11.318,"size":8.254,"height":21.679},{"x":7.925,"y":13.018,"size":7.775,"height":20.191},{"x":26.824,"y":10.786,"size":7.656,"height":20.298},{"x":65.102,"y":10.361,"size":7.656,"height":20.191},{"x":84.36,"y":13.656,"size":7.835,"height":20.085}],"headshots-glam-fashion-dolls":[{"x":46.74,"y":12.062,"size":7.117,"height":19.235},{"x":8.403,"y":12.062,"size":7.177,"height":19.341},{"x":27.781,"y":12.168,"size":7.057,"height":19.129},{"x":66.477,"y":12.38,"size":6.998,"height":18.916},{"x":84.36,"y":13.124,"size":6.998,"height":18.597}],"headshots-skydiving":[{"x":46.172,"y":14.665,"size":8.074,"height":23.167},{"x":8.792,"y":11.902,"size":8.014,"height":23.273},{"x":27.632,"y":16.791,"size":7.835,"height":22.635},{"x":68.481,"y":15.197,"size":7.955,"height":23.061},{"x":86.244,"y":13.071,"size":8.014,"height":23.379}],"headshots-whitewater-rafting":[{"x":46.172,"y":13.815,"size":8.134,"height":21.785},{"x":6.699,"y":11.158,"size":7.955,"height":21.36},{"x":26.974,"y":14.24,"size":8.014,"height":21.36},{"x":66.328,"y":16.472,"size":7.955,"height":20.723},{"x":84.51,"y":13.496,"size":7.656,"height":20.51}],"headshots-motocross":[{"x":46.83,"y":8.183,"size":6.34,"height":16.047},{"x":8.732,"y":9.883,"size":6.4,"height":15.834},{"x":27.632,"y":9.139,"size":6.041,"height":14.984},{"x":66.328,"y":8.714,"size":6.28,"height":15.834},{"x":85.945,"y":8.927,"size":6.22,"height":15.622}],"headshots-roller-coaster":[{"x":46.531,"y":24.336,"size":7.117,"height":19.447},{"x":10.586,"y":22.529,"size":7.117,"height":19.766},{"x":29.067,"y":26.355,"size":6.639,"height":18.704},{"x":67.225,"y":26.993,"size":6.459,"height":17.853},{"x":84.39,"y":23.698,"size":6.878,"height":18.81}],"headshots-horseback-riding":[{"x":39.234,"y":15.515,"size":4.545,"height":11.158},{"x":6.758,"y":15.09,"size":4.545,"height":11.371},{"x":22.667,"y":14.346,"size":4.545,"height":11.265},{"x":54.964,"y":15.303,"size":4.605,"height":10.308},{"x":71.651,"y":17.003,"size":4.486,"height":10.946},{"x":88.636,"y":14.559,"size":4.605,"height":11.158}],"headshots-bicycle-riders":[{"x":40.072,"y":9.671,"size":5.024,"height":13.496},{"x":6.758,"y":9.989,"size":5.203,"height":13.709},{"x":24.222,"y":10.946,"size":5.024,"height":13.39},{"x":56.34,"y":11.158,"size":4.964,"height":13.39},{"x":71.471,"y":10.946,"size":5.144,"height":13.603},{"x":88.218,"y":11.158,"size":5.024,"height":13.39}],"headshots-hippie-festival":[{"x":36.423,"y":13.603,"size":6.16,"height":16.684},{"x":7.177,"y":13.071,"size":6.519,"height":17.322},{"x":22.129,"y":17.641,"size":6.22,"height":16.684},{"x":54.067,"y":18.172,"size":6.1,"height":16.472},{"x":70.754,"y":15.94,"size":6.16,"height":16.791},{"x":87.739,"y":15.409,"size":6.459,"height":17.003}],"headshots-alien-crew":[{"x":39.055,"y":21.679,"size":6.758,"height":17.216},{"x":6.699,"y":20.829,"size":6.818,"height":17.322},{"x":23.026,"y":21.998,"size":6.699,"height":17.216},{"x":54.545,"y":23.167,"size":6.639,"height":16.472},{"x":71.053,"y":21.998,"size":6.579,"height":16.153},{"x":87.38,"y":21.573,"size":6.699,"height":16.684}],"headshots-native-heritage":[{"x":37.799,"y":11.796,"size":6.758,"height":17.109},{"x":6.16,"y":11.477,"size":7.057,"height":17.535},{"x":22.787,"y":16.684,"size":6.519,"height":16.472},{"x":53.888,"y":15.622,"size":6.459,"height":16.366},{"x":70.215,"y":11.796,"size":6.639,"height":16.366},{"x":85.885,"y":14.984,"size":6.639,"height":16.472}],"headshots-senior-underwear-runway":[{"x":38.995,"y":7.226,"size":4.665,"height":11.796},{"x":10.167,"y":8.077,"size":4.725,"height":11.902},{"x":25.359,"y":11.583,"size":4.545,"height":11.796},{"x":55.383,"y":10.946,"size":4.426,"height":11.583},{"x":71.711,"y":7.545,"size":4.665,"height":11.158},{"x":86.423,"y":11.477,"size":4.486,"height":11.477}],"headshots-senior-laundry-day":[{"x":37.62,"y":5.739,"size":4.785,"height":13.071},{"x":11.005,"y":5.632,"size":4.904,"height":13.177},{"x":24.282,"y":11.477,"size":4.844,"height":12.009},{"x":54.426,"y":9.671,"size":4.725,"height":12.434},{"x":68.959,"y":6.801,"size":4.785,"height":12.752},{"x":85.646,"y":8.077,"size":4.904,"height":12.859}],"headshots-limo-pool-party":[{"x":41.148,"y":27.099,"size":5.024,"height":11.265},{"x":10.586,"y":24.548,"size":5.323,"height":12.54},{"x":26.675,"y":25.93,"size":5.024,"height":12.115},{"x":56.22,"y":26.036,"size":5.024,"height":12.115},{"x":70.036,"y":26.142,"size":5.084,"height":11.902},{"x":84.928,"y":25.717,"size":5.024,"height":12.009}],"headshots-chicken-band":[{"x":37.022,"y":23.061,"size":5.084,"height":12.221},{"x":7.955,"y":23.061,"size":5.263,"height":12.221},{"x":22.787,"y":27.099,"size":4.725,"height":10.627},{"x":55.801,"y":25.186,"size":4.785,"height":11.371},{"x":72.727,"y":26.567,"size":4.725,"height":10.733},{"x":88.038,"y":24.336,"size":5.203,"height":12.221}],"headshots-toilet-throne-meeting":[{"x":38.696,"y":17.322,"size":5.801,"height":15.515},{"x":6.4,"y":17.109,"size":5.861,"height":15.515},{"x":24.222,"y":19.554,"size":4.904,"height":13.284},{"x":55.443,"y":19.022,"size":5.323,"height":14.559},{"x":70.993,"y":17.96,"size":5.742,"height":15.197},{"x":88.218,"y":18.385,"size":5.144,"height":14.24}],"headshots-dino-dance-party":[{"x":37.56,"y":20.829,"size":5.502,"height":13.284},{"x":6.34,"y":20.616,"size":5.383,"height":13.284},{"x":23.146,"y":23.486,"size":5.263,"height":12.752},{"x":54.187,"y":22.848,"size":5.443,"height":12.221},{"x":70.933,"y":23.167,"size":5.801,"height":13.709},{"x":86.782,"y":21.679,"size":5.144,"height":12.646}],"headshots-noir-nightclub":[{"x":38.995,"y":31.137,"size":6.699,"height":16.047},{"x":6.818,"y":27.311,"size":6.878,"height":16.897},{"x":24.282,"y":30.606,"size":6.4,"height":16.047},{"x":55.562,"y":31.562,"size":6.34,"height":15.94},{"x":70.156,"y":28.799,"size":6.818,"height":17.003},{"x":88.218,"y":28.48,"size":6.699,"height":16.684}],"headshots-retro-diner-1950s":[{"x":41.208,"y":11.158,"size":4.904,"height":11.902},{"x":9.33,"y":11.583,"size":4.964,"height":12.009},{"x":27.213,"y":12.327,"size":4.605,"height":11.796},{"x":57.596,"y":12.54,"size":4.964,"height":11.796},{"x":72.727,"y":10.84,"size":4.725,"height":12.434},{"x":88.337,"y":11.69,"size":4.605,"height":12.009}],"headshots-i5-scooter-racers":[{"x":39.833,"y":23.486,"size":4.545,"height":11.583},{"x":8.074,"y":23.592,"size":4.605,"height":11.583},{"x":23.804,"y":21.36,"size":4.665,"height":12.009},{"x":55.682,"y":22.848,"size":4.605,"height":11.583},{"x":71.232,"y":24.23,"size":4.486,"height":11.371},{"x":87.321,"y":23.379,"size":4.486,"height":11.371}],"headshots-senior-metal-band":[{"x":40.789,"y":30.925,"size":3.947,"height":10.202},{"x":6.878,"y":26.674,"size":4.605,"height":11.477},{"x":23.146,"y":29.224,"size":4.605,"height":11.902},{"x":57.297,"y":31.031,"size":3.947,"height":10.202},{"x":73.385,"y":28.162,"size":4.067,"height":10.627},{"x":87.799,"y":25.611,"size":4.605,"height":11.371}],"headshots-stadium-rock-concert":[{"x":53.409,"y":26.249,"size":4.605,"height":11.265},{"x":8.373,"y":23.167,"size":4.665,"height":10.84},{"x":22.548,"y":25.186,"size":4.605,"height":11.583},{"x":37.081,"y":18.916,"size":4.844,"height":12.221},{"x":69.438,"y":31.881,"size":4.007,"height":9.458},{"x":85.586,"y":24.548,"size":4.665,"height":11.69}],"headshots-grandpa-rap-crew":[{"x":37.978,"y":17.109,"size":6.041,"height":14.134},{"x":9.629,"y":18.066,"size":6.041,"height":14.134},{"x":23.026,"y":18.385,"size":5.861,"height":13.815},{"x":54.127,"y":17.322,"size":5.861,"height":13.921},{"x":70.933,"y":19.129,"size":5.921,"height":13.709},{"x":86.663,"y":21.148,"size":6.1,"height":14.24}],"headshots-wrestling-showdown":[{"x":28.349,"y":19.66,"size":4.964,"height":12.752},{"x":13.995,"y":12.752,"size":5.443,"height":13.815},{"x":39.892,"y":13.815,"size":5.144,"height":13.177},{"x":54.545,"y":12.009,"size":5.144,"height":13.071},{"x":72.01,"y":17.853,"size":5.084,"height":13.603},{"x":85.586,"y":13.284,"size":5.263,"height":13.284}],"headshots-granny-motorcycle-gang":[{"x":40.431,"y":26.567,"size":4.904,"height":12.434},{"x":8.373,"y":24.655,"size":5.203,"height":13.177},{"x":25.778,"y":22.635,"size":4.904,"height":12.009},{"x":57.237,"y":22.529,"size":5.024,"height":12.646},{"x":74.462,"y":26.567,"size":5.203,"height":12.752},{"x":89.115,"y":25.292,"size":5.024,"height":12.54}],"headshots-shopping-cart-racers":[{"x":39.593,"y":32.094,"size":5.144,"height":12.221},{"x":7.536,"y":29.224,"size":5.144,"height":12.646},{"x":24.581,"y":31.031,"size":4.665,"height":12.965},{"x":57.356,"y":34.644,"size":4.486,"height":11.796},{"x":73.385,"y":30.181,"size":5.024,"height":11.796},{"x":90.251,"y":34.644,"size":4.785,"height":11.583}],"headshots-country-beauty-pageant":[{"x":38.517,"y":21.892,"size":4.964,"height":13.603},{"x":9.51,"y":19.979,"size":5.024,"height":13.709},{"x":23.565,"y":16.684,"size":4.904,"height":13.284},{"x":53.17,"y":16.366,"size":4.964,"height":13.603},{"x":71.053,"y":19.341,"size":4.964,"height":13.815},{"x":86.304,"y":17.428,"size":5.084,"height":13.39}],"headshots-sumo-tournament":[{"x":40.371,"y":24.973,"size":4.246,"height":10.84},{"x":10.526,"y":25.08,"size":4.545,"height":11.477},{"x":25.538,"y":29.012,"size":4.306,"height":10.733},{"x":57.057,"y":28.055,"size":3.708,"height":9.777},{"x":73.744,"y":27.311,"size":4.007,"height":10.733},{"x":90.012,"y":30.287,"size":4.187,"height":10.946}],"headshots-airport-security-chaos":[{"x":37.261,"y":11.902,"size":5.323,"height":12.646},{"x":7.416,"y":14.772,"size":5.144,"height":13.39},{"x":23.385,"y":15.515,"size":4.904,"height":12.752},{"x":54.306,"y":12.752,"size":4.964,"height":12.859},{"x":72.488,"y":19.129,"size":4.665,"height":12.115},{"x":87.201,"y":13.177,"size":5.263,"height":12.54}],"headshots-sixty-year-reunion":[{"x":40.072,"y":24.655,"size":6.459,"height":16.366},{"x":7.715,"y":22.423,"size":6.699,"height":18.172},{"x":23.804,"y":34.644,"size":6.16,"height":15.94},{"x":56.34,"y":32.306,"size":5.861,"height":15.515},{"x":72.368,"y":24.548,"size":6.34,"height":16.897},{"x":87.679,"y":31.137,"size":6.1,"height":15.409}],"headshots-senior-olympics":[{"x":37.919,"y":15.515,"size":7.237,"height":17.428},{"x":10.646,"y":17.109,"size":7.237,"height":17.641},{"x":23.565,"y":23.486,"size":6.998,"height":17.109},{"x":54.904,"y":24.761,"size":6.818,"height":16.578},{"x":71.531,"y":21.148,"size":6.938,"height":16.897},{"x":86.005,"y":26.036,"size":7.117,"height":17.109}],"headshots-country-boy-band":[{"x":42.165,"y":21.148,"size":5.263,"height":12.752},{"x":11.842,"y":17.747,"size":5.742,"height":13.603},{"x":26.555,"y":18.81,"size":5.502,"height":13.071},{"x":57.117,"y":19.66,"size":5.383,"height":12.221},{"x":73.505,"y":19.979,"size":5.323,"height":12.752},{"x":87.141,"y":18.704,"size":5.323,"height":12.752}],"headshots-granny-tattoo-parlor":[{"x":38.457,"y":17.747,"size":7.237,"height":18.278},{"x":5.682,"y":21.785,"size":7.177,"height":18.916},{"x":21.232,"y":17.747,"size":7.057,"height":17.96},{"x":57.656,"y":25.292,"size":7.117,"height":17.535},{"x":72.907,"y":22.954,"size":6.639,"height":16.366},{"x":87.5,"y":19.66,"size":7.536,"height":18.491}],"headshots-underwear-superheroes":[{"x":40.73,"y":13.39,"size":3.648,"height":9.352},{"x":11.364,"y":11.158,"size":3.828,"height":9.671},{"x":26.974,"y":17.109,"size":3.589,"height":8.927},{"x":56.16,"y":17.96,"size":3.409,"height":8.714},{"x":70.694,"y":13.284,"size":3.708,"height":9.352},{"x":86.962,"y":17.216,"size":3.828,"height":9.458}],"headshots-executive-office-meeting":[{"x":22.309,"y":28.48,"size":6.16,"height":16.047},{"x":4.665,"y":27.418,"size":6.758,"height":16.684},{"x":39.115,"y":27.205,"size":6.28,"height":16.366},{"x":55.921,"y":29.649,"size":6.16,"height":15.834},{"x":72.01,"y":27.949,"size":6.28,"height":16.153},{"x":88.278,"y":28.587,"size":6.28,"height":16.259}],"headshots-creative-office-meeting":[{"x":53.469,"y":28.48,"size":7.177,"height":18.491},{"x":6.22,"y":28.48,"size":7.117,"height":18.704},{"x":22.727,"y":28.162,"size":6.998,"height":18.278},{"x":38.995,"y":32.094,"size":6.22,"height":17.003},{"x":72.189,"y":30.712,"size":6.459,"height":16.897},{"x":87.022,"y":28.799,"size":7.177,"height":18.704}],"headshots-monday-office-meeting":[{"x":55.144,"y":29.649,"size":6.28,"height":15.94},{"x":5.144,"y":26.78,"size":6.938,"height":17.216},{"x":23.565,"y":31.987,"size":5.921,"height":14.346},{"x":38.098,"y":29.543,"size":6.16,"height":15.409},{"x":72.428,"y":27.843,"size":6.22,"height":15.834},{"x":90.61,"y":32.094,"size":6.041,"height":15.09}],"headshots-mayhem-manor":[{"x":8.672,"y":29.118,"size":4.725,"height":12.009},{"x":24.043,"y":30.181,"size":4.725,"height":11.902},{"x":38.696,"y":30.818,"size":4.665,"height":11.796},{"x":54.725,"y":29.756,"size":4.785,"height":11.902},{"x":71.292,"y":29.543,"size":4.725,"height":11.796},{"x":85.347,"y":30.499,"size":4.844,"height":11.796}],"headshots-bluegrass":[{"x":40.73,"y":17.641,"size":5.502,"height":13.815},{"x":10.825,"y":14.559,"size":6.1,"height":15.515},{"x":25.718,"y":18.066,"size":4.904,"height":14.24},{"x":53.648,"y":14.984,"size":5.383,"height":14.772},{"x":71.232,"y":19.235,"size":5.443,"height":14.559},{"x":85.885,"y":15.834,"size":5.203,"height":14.028}],"headshots-opera":[{"x":39.354,"y":21.998,"size":5.502,"height":14.772},{"x":7.835,"y":17.641,"size":5.801,"height":15.409},{"x":23.445,"y":23.379,"size":5.502,"height":14.665},{"x":55.921,"y":19.66,"size":5.682,"height":14.878},{"x":73.565,"y":25.08,"size":5.562,"height":13.815},{"x":89.115,"y":21.892,"size":5.502,"height":14.559}],"headshots-orchestra":[{"x":38.636,"y":14.24,"size":5.682,"height":16.153},{"x":7.775,"y":18.704,"size":5.682,"height":15.834},{"x":23.325,"y":25.611,"size":5.801,"height":15.834},{"x":56.459,"y":24.973,"size":5.861,"height":16.047},{"x":72.189,"y":22.423,"size":5.861,"height":16.047},{"x":85.526,"y":18.278,"size":5.502,"height":14.665}],"headshots-backwoods-blues":[{"x":38.696,"y":20.085,"size":5.682,"height":15.409},{"x":5.921,"y":18.491,"size":6.16,"height":15.94},{"x":20.275,"y":17.216,"size":6.041,"height":15.409},{"x":53.05,"y":18.81,"size":5.921,"height":15.303},{"x":71.172,"y":31.775,"size":4.605,"height":12.965},{"x":85.407,"y":17.322,"size":5.144,"height":13.603}],"headshots-baby-band":[{"x":37.62,"y":35.069,"size":7.536,"height":17.428},{"x":5.502,"y":34.325,"size":8.014,"height":18.81},{"x":21.95,"y":35.707,"size":7.596,"height":18.066},{"x":54.486,"y":34.538,"size":7.596,"height":17.641},{"x":71.232,"y":35.919,"size":7.715,"height":18.278},{"x":87.44,"y":36.026,"size":7.656,"height":17.96}],"headshots-toddler-band":[{"x":39.354,"y":15.09,"size":5.622,"height":13.815},{"x":5.981,"y":16.791,"size":5.801,"height":14.24},{"x":24.282,"y":22.848,"size":5.443,"height":13.603},{"x":57.416,"y":18.704,"size":5.443,"height":13.603},{"x":74.641,"y":16.684,"size":5.861,"height":14.346},{"x":89.773,"y":20.085,"size":5.682,"height":14.134}]};
    const ids=['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4','rtrnSeatPlaceholder5','rtrnSeatPlaceholder6'];
    assert.deepEqual(await p.locator('#sceneList .scene-category[data-category="Head Shots"] [data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene)),Object.keys(expected));
    async function checkFaces(scene,solo=false,host=1){
      const actual=await p.evaluate(ids=>{
        const stage=document.getElementById('stage').getBoundingClientRect();
        return ids.map(id=>{const el=document.getElementById(id),box=el.getBoundingClientRect(),style=getComputedStyle(el);
          return {x:(box.left-stage.left)/stage.width*100,y:(box.top-stage.top)/stage.height*100,size:box.width/stage.width*100,height:box.height/stage.height*100,radius:style.borderRadius,visible:!!box.width&&!!box.height&&style.display!=='none'};
        });
      },ids);
      const count=solo?1:expected[scene].length;
      for(let n=0;n<count;n++){
        assert(actual[n].visible,scene+' seat '+(n+1)+' is visible');
        assert.equal(actual[n].radius,'50%',scene+' seat '+(n+1)+' is oval');
        const slot=n===0?host-1:n===host-1?0:n;
        for(const key of ['x','y','size','height'])assert(Math.abs(actual[n][key]-expected[scene][slot][key])<0.7,scene+' seat '+(n+1)+' '+key+' is fitted to the costume');
      }
      assert(actual.slice(count).every(seat=>!seat.visible),'Camera boxes beyond the selected seat count are hidden');
    }
    async function checkDefaultFacePixels(scene,filled=true,excludeSlot=0){
      await p.waitForFunction(({geo,filled,excludeSlot})=>{
        const layer=document.getElementById('rtrnHeadShotFaceLayer');
        if(!layer||layer.hidden)return !filled;
        const ctx=layer.getContext('2d');
        return geo.every((f,i)=>{
          const alpha=ctx.getImageData(Math.round((f.x+f.size/2)*12.8),Math.round((f.y+f.height/2)*7.2),1,1).data[3];
          const excluded=Array.isArray(excludeSlot)?excludeSlot:[excludeSlot];
          return excluded.includes(i+1)||!filled?alpha===0:alpha>240;
        });
      },{geo:expected[scene],filled,excludeSlot});
    }
    for(const scene of Object.keys(expected)){
      await p.evaluate(id=>pickScene(id),scene);
      await p.waitForFunction(id=>{const img=document.getElementById('stageBackgroundImage');return img.src.endsWith(id+'.png')&&img.complete&&img.naturalWidth>0&&document.getElementById('stage').classList.contains('rtrn-headshots')},scene);
      await chooseAllSeats(p);
      await checkFaces(scene);
      await checkDefaultFacePixels(scene);
      assert.equal(await p.locator('#rtrnBoxLevel').textContent(),'Fixed');
      assert(await p.locator('#rtrnBoxMax').isDisabled());
      const costume=p.locator('#rtrnHeadShotCostume');
      assert(await costume.isVisible(),'Host costume selector is available in Head Shots');
      if(scene==='headshots-stadium-rock-concert'||scene==='headshots-wrestling-showdown'){
        const defaultName=scene==='headshots-stadium-rock-concert'?'Pink keyboardist · center right':'Pink champion · left';
        assert.equal(await costume.inputValue(),'1','Featured woman costume is selected at first entry');
        assert.equal(await costume.locator('option:checked').textContent(),defaultName,'Host starts in the featured woman costume');
      }
      const count=expected[scene].length,last=String(count);
      assert.equal(await costume.locator('option').count(),count,'All costume bodies can be selected');
      assert.equal(await p.locator('#rtrnSeatQuick').inputValue(),last,'Scene allows its full costume count');
      assert(await p.locator('#rtrnSeatUp').isDisabled(),'Plus stops at the scene capacity');
      await costume.selectOption('3');await checkFaces(scene,false,3);
      await p.locator('#rtrnSeatQuick').selectOption('1');await checkFaces(scene,true,3);
      await costume.selectOption(last);await checkFaces(scene,true,count);await checkDefaultFacePixels(scene);
      await chooseAllSeats(p);await checkFaces(scene,false,count);
      await p.setViewportSize({width:390,height:844});await checkFaces(scene,false,count);
      await costume.selectOption('1');await checkFaces(scene);
      await p.setViewportSize({width:1440,height:900});
    }
    const recordScene='headshots-mayhem-manor';
    await p.evaluate(id=>pickScene(id),recordScene);await chooseAllSeats(p);
    await p.waitForFunction(()=>document.getElementById('stageBackgroundImage').complete&&document.getElementById('stageBackgroundImage').naturalWidth>0);
    const autoFaces=p.locator('#rtrnHeadShotAutoFaces');
    assert(await autoFaces.isChecked(),'Auto Faces is enabled by default');
    await autoFaces.uncheck();await checkDefaultFacePixels(recordScene,false);
    assert(await p.locator('#rtrnHeadShotFaceLayer').isHidden(),'Auto Faces can be disabled');
    await autoFaces.check();await checkDefaultFacePixels(recordScene);
    // An uploaded portrait must supersede the filler; removing it restores that costume.
    const facePng=await p.evaluate(()=>{
      const c=document.createElement('canvas');c.width=120;c.height=180;
      const x=c.getContext('2d');x.fillStyle='red';x.fillRect(0,0,c.width,c.height);
      return c.toDataURL('image/png').split(',')[1];
    });
    await p.locator('#rtrnHostPortraitFile').setInputFiles({name:'host-face.png',mimeType:'image/png',buffer:Buffer.from(facePng,'base64')});
    await p.waitForFunction(()=>{const img=document.getElementById('rtrnHostPortrait');return !img.hidden&&img.complete&&img.naturalWidth>0});
    await checkDefaultFacePixels(recordScene,true,1);
    await p.locator('#rtrnClearPrimaryPortraits').evaluate(el=>el.click());
    await checkDefaultFacePixels(recordScene);
    await p.locator('#rtrnCameraQuick').click();
    await p.waitForFunction(()=>document.getElementById('cameraVideo').readyState>=2);
    await checkDefaultFacePixels(recordScene,true,1);
    assert(await p.locator('#rtrnGuestTools6').evaluate(el=>!el.hidden),'Sixth seat has source controls');
    await p.locator('#rtrnSeatFile6').setInputFiles({name:'sixth-guest.png',mimeType:'image/png',buffer:Buffer.from(facePng,'base64')});
    await p.waitForFunction(()=>{const img=document.getElementById('rtrnSeatPhoto6');return !img.hidden&&img.complete&&img.naturalWidth>0});
    await checkDefaultFacePixels(recordScene,true,[1,6]);
    await p.evaluate(async()=>{
      const c=document.createElement('canvas');c.width=320;c.height=240;
      const context=c.getContext('2d');context.fillStyle='#00ff00';context.fillRect(0,0,c.width,c.height);
      const stream=c.captureStream(15),timer=setInterval(()=>context.fillRect(0,0,c.width,c.height),66);
      window.__headShotFixture={stream,timer};const video=document.getElementById('cameraVideo');video.srcObject=stream;await video.play();
      window.__headShotSample=()=>{
        const canvas=window.__headShotRecorder;if(!canvas)return false;
        const stage=document.getElementById('stage').getBoundingClientRect(),face=document.getElementById('cameraBox').getBoundingClientRect(),ctx=canvas.getContext('2d');
        const pixel=(x,y)=>ctx.getImageData(Math.round((face.left-stage.left+face.width*x)*canvas.width/stage.width),Math.round((face.top-stage.top+face.height*y)*canvas.height/stage.height),1,1).data;
        const inside=pixel(.5,.5),corner=pixel(.06,.06);
        const other=document.getElementById('rtrnSecondBox').getBoundingClientRect();
        const x=(other.left-stage.left+other.width/2)/stage.width,y=(other.top-stage.top+other.height/2)/stage.height;
        const expected=document.getElementById('rtrnHeadShotFaceLayer').getContext('2d').getImageData(Math.round(x*1280),Math.round(y*720),1,1).data;
        const recorded=ctx.getImageData(Math.round(x*canvas.width),Math.round(y*canvas.height),1,1).data;
        const sameFiller=expected[3]>240&&[0,1,2].reduce((sum,i)=>sum+Math.abs(expected[i]-recorded[i]),0)<45;
        const sixth=document.getElementById('rtrnSeatPlaceholder6').getBoundingClientRect();
        const sixthPixel=ctx.getImageData(Math.round((sixth.left-stage.left+sixth.width/2)*canvas.width/stage.width),Math.round((sixth.top-stage.top+sixth.height/2)*canvas.height/stage.height),1,1).data;
        return sixthPixel[0]>200&&sixthPixel[1]<40&&sixthPixel[2]<40&&sameFiller&&inside[1]>200&&inside[0]<40&&inside[2]<40&&!(corner[1]>200&&corner[0]<40&&corner[2]<40);
      };
    });
    await p.locator('#rtrnRecordQuick').click();
    await p.waitForFunction(()=>window.__headShotSample?.(),null,{timeout:15000});
    await p.waitForFunction(()=>window.__headShotEncodedBytes>0,null,{timeout:15000});
    await p.locator('#rtrnStopRecordQuick').click();
    await p.waitForFunction(()=>/Show saved in this browser|Could not save to the browser library|No video was captured|Could not finish the recording/.test(document.getElementById('rtrnSaveFeedback').textContent),null,{timeout:20000});
    const headShotSave=await p.locator('#rtrnSaveFeedback').textContent();
    assert(headShotSave.includes('Show saved in this browser'),'Head Shots recording save: '+headShotSave);
    await p.evaluate(()=>{clearInterval(window.__headShotFixture.timer);window.__headShotFixture.stream.getTracks().forEach(t=>t.stop())});
    await p.locator('#rtrnCameraStopQuick').click();
    await checkDefaultFacePixels(recordScene,true,6);
    await p.locator('#rtrnClearSeatPhotos').evaluate(el=>el.click());
    await checkDefaultFacePixels(recordScene);
    await p.evaluate(()=>pickScene('medieval-round-table'));await chooseAllSeats(p);
    assert(!(await p.locator('#stage').evaluate(el=>el.classList.contains('rtrn-headshots'))),'Regular scenes restore rectangular video boxes');
    assert(!await p.locator('#rtrnBoxMax').isDisabled(),'Regular scene box resizing remains available');
    assert(!await p.locator('#rtrnHeadShotCostume').isVisible(),'Regular scenes hide the costume selector');
    assert(!await autoFaces.isVisible(),'Regular scenes hide Auto Faces');
    await p.locator('#rtrnHeadShotFaceLayer').waitFor({state:'hidden'});
    assert.deepEqual(errors,[],'No Head Shots runtime errors');
    console.log('Head Shots: fifty-four costume sets (including recorded Mayhem Manor), interchangeable host costumes, five and six oval seats, Solo, phone layout, auto faces, photo/camera priority and recording mask passed.');
  }finally{await headContext.close();}

  // A dedicated context keeps the test portrait out of the main smoke-test library.
  const portraitContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
    const p=await portraitContext.newPage();
    await p.goto(url);
    await p.locator('#rtrnRecordQuick').waitFor({state:'visible'});
    await p.evaluate(()=>pickScene('cozy-2'));
    await p.locator('#rtrnBroadcastTab').evaluate(el=>el.click());
    await p.locator('#rtrnSeatsFold').evaluate(el=>el.open=true);
    const remove=p.locator('#rtrnRemoveTribute');
    assert(await remove.isVisible(),'Guest / tribute photo has a visible remove control');
    assert(await remove.isDisabled(),'No selected photo to remove');
    const png=await p.evaluate(()=>{
      const c=document.createElement('canvas');c.width=120;c.height=240;
      const x=c.getContext('2d');x.fillStyle='red';x.fillRect(0,0,120,120);
      x.fillStyle='blue';x.fillRect(0,120,120,120);
      return c.toDataURL('image/png').split(',')[1];
    });
    await p.locator('#rtrnTributeFile').setInputFiles({name:'test-portrait.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
    await p.waitForFunction(()=>{
      const card=document.getElementById('rtrnTribute'),img=document.getElementById('rtrnTributeImage');
      return !card.hidden&&img.naturalHeight===240&&parseFloat(card.style.height)>40;
    });
    assert.equal(await p.locator('#rtrnTributeImage').evaluate(img=>getComputedStyle(img).objectFit),'contain');
    const id=await p.evaluate(()=>JSON.parse(localStorage.getItem('rtrn-original-hosts-v5')).tributeId);
    assert(id,'Photo selection persisted');
    await remove.click();
    assert(await p.locator('#rtrnTribute').isHidden(),'Remove immediately hides the stage photo');
    assert.equal(await p.locator('#rtrnTributeImage').getAttribute('src'),null);
    assert(!await p.locator('#rtrnShowTribute').isChecked());
    assert(await remove.isDisabled());
    assert(await p.evaluate(async id=>!!await window.RTRNMediaLibrary.getItem(id),id),'Removing from stage preserves the library original');
    await p.reload();
    await p.locator('#rtrnRecordQuick').waitFor({state:'visible'});
    assert(await p.locator('#rtrnTribute').isHidden(),'Removed portrait stays removed after refresh');
    assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('rtrn-original-hosts-v5')).tributeId),'');
    console.log('Tribute photo fitting, removal and saved-library preservation passed.');
  }finally{await portraitContext.close()}

  const mobile = await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce',acceptDownloads:true});
  const page = await mobile.newPage();
  let recordingDownloads=0;
  page.on('download',()=>recordingDownloads++);
  const errors = [];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);
  await page.locator('#rtrnRecordQuick').waitFor({state:'visible'});
  for(const [width,height] of [[320,640],[360,780],[390,844],[412,915],[844,390]]){
    await page.setViewportSize({width,height});
    const dimensions=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth}));
    assert(dimensions.document<=dimensions.viewport+1&&dimensions.body<=dimensions.viewport+1,
      `Phone ${width}x${height} has horizontal overflow: ${JSON.stringify(dimensions)}`);
    assert(await page.locator('#rtrnRecordQuick').isVisible(),`Recording shortcut missing at ${width}x${height}`);
    assert(await page.locator('#rtrnCameraQuick').isVisible(),`Camera shortcut missing at ${width}x${height}`);
    await checkQuickControls(page);
  }
  await page.setViewportSize({width:390,height:844});
  console.log('Phone portrait, landscape and horizontal overflow checks passed.');
  // A creator's name is private to their browser; reset must retain the original studio.
  await page.locator('#rtrnBrandOpen').tap();
  await page.locator('#rtrnBrandName').fill('Sunshine Podcast Network');
  await page.locator('#rtrnBrandShort').fill('SPN');
  await page.locator('#rtrnBrandForm button[type=submit]').tap();
  assert.match(await page.locator('.branding h1').innerText(),/Sunshine Podcast Network/);
  assert.match(await page.locator('#networkMark .mark').innerText(),/SPN/);
  assert.equal(await page.locator('#networkMark .network-name').innerText(),'SUNSHINE PODCAST NETWORK');
  assert.match(await page.locator('#segmentLabel').innerText(),/SUNSHINE PODCAST NETWORK/);
  await page.waitForFunction(()=>document.querySelector('[data-frame-id="original-podcast-logo"] img')?.naturalWidth>0);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('rtrn-v1')).studioName),'Sunshine Podcast Network');
  await page.reload();
  await page.waitForFunction(()=>document.title.includes('Sunshine Podcast Network'));
  assert.match(await page.locator('#networkMark .mark').innerText(),/SPN/);
  const otherContext=await browser.newContext();
  try {
    const other=await otherContext.newPage();await other.goto(url);
    assert.match(await other.locator('.branding h1').innerText(),/RTRN Studio/);
  }finally{await otherContext.close();}
  await page.locator('#rtrnBrandOpen').tap();
  await page.locator('#rtrnBrandReset').tap();
  assert.match(await page.locator('.branding h1').innerText(),/RTRN Studio/);
  assert.match(await page.locator('#networkMark .mark').innerText(),/RTRN/);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('rtrn-v1')).studioName),'');
  console.log('Custom branding, scene sign, persistence, browser isolation and reset passed.');

  assert.equal(await page.locator('details[open]').count(),0,'All expandable sections start closed on mobile');
  await page.locator('#rtrnControlMap > summary').tap();
  assert.equal(await page.locator('#rtrnControlMap [data-control-section]').count(),12);
  assert(await page.locator('#rtrnSeatQuick').isDisabled(),'Original podcast is a one-seat scene');
  await page.locator('[data-control-section="interview"]').tap();
  assert.match(await page.locator('#sceneStatus').textContent(),/Guest Interview Desk Set/);
  assert(await page.locator('#rtrnSeatQuick').isEnabled(),'The interview shortcut selects guest seating');
  await page.waitForFunction(()=>{
    const host=document.getElementById('cameraBox'),guest=document.getElementById('rtrnSecondBox');
    const a=host.getBoundingClientRect(),b=guest.getBoundingClientRect(),banner=document.getElementById('lowerThird').getBoundingClientRect();
    return !guest.hidden&&a.width>0&&b.width>0&&a.right<b.left&&a.bottom<=banner.top+1&&b.bottom<=banner.top+1;
  });
  assert(await page.locator('#rtrnInterviewFold').isVisible(),'Interview controls open from a one-seat scene');
  assert.equal(await page.locator('#rtrnInterviewFold').evaluate(el=>el.open),true);
  await page.locator('#rtrnPodcastQuick').tap();
  assert(await page.locator('#rtrnInterviewFold').isHidden(),'Returning to Solo hides guest controls');
  await page.locator('[data-control-section="saved"]').tap();
  assert(await page.locator('#rtrnSavedSelect').isVisible(),'Saved Recordings is reachable from the phone guide');
  await page.locator('[data-control-section="camera"]').tap();
  assert(await page.locator('#rtrnAudioInput').isVisible(),'Microphone setup is reachable from the phone guide');
  assert(await page.locator('#rtrnCameraQuick').isVisible(),'Camera shortcut stays accessible');
  await page.locator('#rtrnSavedShowsFold').evaluate(el=>el.open=false);
  await page.locator('#rtrnAudioSetup > summary').tap();
  await page.locator('#rtrnControlMap > summary').tap();
  const editorHelp=page.locator('#rtrnEditorHelp');
  assert.equal(await editorHelp.evaluate(el=>el.open),false,'Editor directions start closed');
  assert.match(await editorHelp.textContent(),/Mark start at playhead/);
  assert.match(await editorHelp.textContent(),/Export edited copy/);
  await editorHelp.locator('summary').evaluate(el=>el.click());
  assert.equal(await editorHelp.evaluate(el=>el.open),true,'Editor instructions can expand');
  await editorHelp.locator('summary').evaluate(el=>el.click());
  assert.equal(await editorHelp.evaluate(el=>el.open),false,'Editor instructions can collapse');
  const sceneSummary = page.locator('#sceneFold > summary');
  await sceneSummary.tap();
  assert.equal(await page.locator('#sceneFold').evaluate(el=>el.open),true,'Tapping the scene arrow opens the section');
  assert.equal(await page.locator('#sceneList .scene-category[open]').count(),0,'Scene categories start closed on phones');
  await page.locator('#rtrnSceneSearch').fill('rain');
  assert.equal(await page.locator('#sceneList .scene-category:not([open])').count(),0,'Search opens every matching group');
  assert(await page.locator('#sceneList button[data-scene="rubber-duck-car-wash"]').isVisible(),'Partial matching also finds rainbow-lit Car Scenes');
  assert(await page.locator('#sceneList button[data-scene="rainy-record-loft"]').isVisible(),'Rain also finds Rainy Record Loft');
  assert(await page.locator('#sceneList button[data-scene="window-weather"]').isVisible());
  await page.locator('#rtrnSceneSearch').fill('');
  assert.equal(await page.locator('#sceneList .scene-category[open]').count(),0,'Clearing search closes categories opened only by the search');
  await page.locator('#rtrnSceneSearch').fill('shopping cart');
  assert(await page.locator('#sceneList button[data-scene="window-cart-skateboard"]').isVisible());
  await page.locator('#rtrnSceneSearch').fill('');
  assert.equal(await page.locator('#sceneList .scene-category[open]').count(),0);
  await sceneSummary.tap();
  assert.equal(await page.locator('#sceneFold').evaluate(el=>el.open),false,'Tapping again closes the section');
  const startButton=page.locator('#rtrnRecordQuick'), stopButton=page.locator('#rtrnStopRecordQuick');
  assert(await startButton.isEnabled());
  assert(await stopButton.isVisible());
  assert(await stopButton.isDisabled());
  const startCam=page.locator('#rtrnCameraQuick'),stopCam=page.locator('#rtrnCameraStopQuick');
  await checkQuickControls(page);
  await page.getByRole('button',{name:'Decrease music volume'}).tap();
  assert.equal(await page.locator('#rtrnMusicLevel').textContent(),'45%');
  assert.equal(await page.locator('#rtrnVoiceLevel').textContent(),'100%','Music changes do not affect voice');
  const voiceStudio=page.locator('#rtrnAudioSetup + details > summary');
  await voiceStudio.tap();
  assert(!await page.locator('#rtrnMicAutoGain').isChecked(),'Manual microphone gain is the default');
  assert(!await page.locator('#rtrnMicNoiseSuppression').isChecked(),'Noise suppression is opt-in');
  assert(await page.locator('#rtrnMicEchoCancellation').isChecked(),'Echo protection remains enabled by default');
  assert.equal(await page.locator('#rtrnMicCompression').inputValue(),'gentle');
  await page.locator('#rtrnMicAutoGain').check();
  await page.locator('#rtrnMicNoiseSuppression').check();
  await page.locator('#rtrnMicEchoCancellation').uncheck();
  await page.locator('#rtrnMicCompression').selectOption('strong');
  await page.locator('#rtrnMicGainPlus').tap();
  await page.locator('#rtrnVoicePreset').selectOption('warm');
  await page.locator('#rtrnVoiceRumble').check();
  assert.equal(await page.locator('#rtrnMicGainValue').textContent(),'105%');
  assert.equal(await page.locator('#rtrnMusicLevel').textContent(),'45%','Host gain leaves music unchanged');
  assert.equal(await page.locator('#rtrnRecordingQuality').inputValue(),'standard','Default retains mobile-friendly bitrate');
  await page.evaluate(()=>{const q=document.getElementById('rtrnRecordingQuality');q.value='high';q.dispatchEvent(new Event('change',{bubbles:true}));});
  assert.match(await page.locator('#rtrnQualityStatus').textContent(),/192 kbps/);
  await page.reload();
  assert.equal(await page.locator('#rtrnRecordingQuality').inputValue(),'high','Recording quality persists across reloads');
  await page.evaluate(()=>{const q=document.getElementById('rtrnRecordingQuality');q.value='fullhd';q.dispatchEvent(new Event('change',{bubbles:true}));});
  assert.match(await page.locator('#rtrnQualityStatus').textContent(),/1080p/);
  await page.reload();
  assert.equal(await page.locator('#rtrnRecordingQuality').inputValue(),'fullhd','Full HD preference persists across reloads');
  assert.equal(await page.locator('#rtrnMusicLevel').textContent(),'45%','Mixer levels persist across reloads');
  await voiceStudio.tap();
  assert.equal(await page.locator('#rtrnMicGainValue').textContent(),'105%','Host gain persists');
  assert.equal(await page.locator('#rtrnVoicePreset').inputValue(),'warm');
  assert(await page.locator('#rtrnVoiceRumble').isChecked());
  assert(await page.locator('#rtrnMicAutoGain').isChecked());
  assert(await page.locator('#rtrnMicNoiseSuppression').isChecked());
  assert(!await page.locator('#rtrnMicEchoCancellation').isChecked());
  assert.equal(await page.locator('#rtrnMicCompression').inputValue(),'strong');
  await page.locator('#rtrnVoiceReset').tap();
  assert(!await page.locator('#rtrnMicAutoGain').isChecked());
  assert(!await page.locator('#rtrnMicNoiseSuppression').isChecked());
  assert(await page.locator('#rtrnMicEchoCancellation').isChecked());
  assert.equal(await page.locator('#rtrnMicCompression').inputValue(),'gentle');
  assert.equal(await page.locator('#rtrnMicGainValue').textContent(),'100%');
  assert.equal(await page.locator('#rtrnVoicePreset').inputValue(),'original');
  assert(!await page.locator('#rtrnVoiceRumble').isChecked());
  await voiceStudio.tap();
  await page.getByRole('button',{name:'Increase music volume'}).tap();
  assert.equal(await page.locator('#rtrnMusicLevel').textContent(),'50%');
  assert(await startCam.isEnabled());assert(await stopCam.isDisabled());
  // Simulate an Android permission refusal, then retry without refreshing.
  // Fake media is used; this does not replace physical phone permission testing.
  await page.evaluate(()=>{
    const media=navigator.mediaDevices;
    window.RTRNTestGetUserMedia=media.getUserMedia;
    media.getUserMedia=function(constraints){
      if(constraints.video)return Promise.reject(new DOMException('Test camera permission denied','NotAllowedError'));
      return window.RTRNTestGetUserMedia.call(this,constraints);
    };
  });
  await startCam.tap();
  await page.waitForFunction(()=>document.getElementById('cameraStatus').textContent.includes('Test camera permission denied')&&!document.getElementById('rtrnCameraQuick').disabled);
  assert(await stopCam.isDisabled(),'Refused camera permission does not leave a running camera');
  assert.equal(await page.locator('#cameraVideo').evaluate(el=>el.srcObject),null);
  await page.evaluate(()=>{navigator.mediaDevices.getUserMedia=window.RTRNTestGetUserMedia;delete window.RTRNTestGetUserMedia;});
  await startCam.tap();
  await page.waitForFunction(()=>{const video=document.getElementById('cameraVideo');return video.srcObject?.getVideoTracks().some(t=>t.readyState==='live')&&video.readyState>=2&&!document.getElementById('rtrnCameraStopQuick').disabled});
  assert(await startCam.isDisabled());
  const zoomIn=page.locator('#rtrnCameraZoomPlus'),zoomOut=page.locator('#rtrnCameraZoomMinus'),zoomValue=page.locator('#rtrnCameraZoomLevel');
  const hostBox=await page.locator('#cameraBox').boundingBox();
  const guestTransform=await page.locator('#rtrnSecondVideo').evaluate(el=>el.style.transform);
  assert.equal(await zoomValue.textContent(),'100%');
  assert(await zoomOut.isEnabled(),'100% is not the minimum zoom');
  await zoomIn.tap();
  assert.equal(await zoomValue.textContent(),'110%');
  assert.equal(await page.locator('#cameraVideo').evaluate(el=>getComputedStyle(el).transform),'matrix(-1.1, 0, 0, 1.1, 0, 0)');
  assert.deepEqual(await page.locator('#cameraBox').boundingBox(),hostBox,'Zoom must not resize the seat');
  assert.equal(await page.locator('#rtrnSecondVideo').evaluate(el=>el.style.transform),guestTransform,'Guest camera stays unchanged');
  await zoomIn.evaluate(el=>{for(let i=0;i<25;i++)el.click()});
  assert.equal(await zoomValue.textContent(),'300%');
  assert(await zoomIn.isDisabled());
  await zoomOut.evaluate(el=>{for(let i=0;i<35;i++)el.click()});
  assert.equal(await zoomValue.textContent(),'20%');
  assert(await zoomOut.isDisabled());
  assert.equal(await page.locator('#cameraVideo').evaluate(el=>getComputedStyle(el).transform),'matrix(-0.2, 0, 0, 0.2, 0, 0)');
  assert.deepEqual(await page.locator('#cameraBox').boundingBox(),hostBox,'Zoom out must not resize the seat');
  assert.equal(await page.locator('#rtrnSecondVideo').evaluate(el=>el.style.transform),guestTransform,'Zoom out must not change guest framing');
  await zoomIn.evaluate(el=>{for(let i=0;i<8;i++)el.click()});
  assert.equal(await zoomValue.textContent(),'100%');
  assert(await zoomOut.isEnabled());
  assert.equal(await page.locator('#cameraVideo').evaluate(el=>el.style.transform),'');
  assert(await stopCam.isEnabled(),'Zoom does not restart or stop the camera');
  const positionValue=page.locator('#rtrnCameraPositionLevel');
  const right=page.locator('#rtrnCameraRight'),left=page.locator('#rtrnCameraLeft');
  const up=page.locator('#rtrnCameraUp'),down=page.locator('#rtrnCameraDown');
  const resetFraming=page.locator('#rtrnCameraReset');
  const originalScene=await page.locator('#sceneList [data-scene].active').getAttribute('data-scene');
  const otherScene=originalScene==='cozy-1'?'news':'cozy-1';
  assert.equal(await positionValue.textContent(),'0%, 0%');
  await right.tap();await up.tap();await zoomOut.tap();
  assert.equal(await positionValue.textContent(),'5%, -5%');
  assert.equal(await zoomValue.textContent(),'90%');
  assert.equal(await page.locator('#cameraVideo').evaluate(el=>el.style.transform),'translate(5%, -5%) scale(-0.9, 0.9)');
  assert.deepEqual(await page.locator('#cameraBox').boundingBox(),hostBox,'Position does not move the host seat');
  assert.equal(await page.locator('#rtrnSecondVideo').evaluate(el=>el.style.transform),guestTransform,'Position does not change the guest');
  await page.evaluate(id=>pickScene(id),otherScene);
  assert.equal(await positionValue.textContent(),'0%, 0%');
  assert.equal(await zoomValue.textContent(),'100%');
  await left.tap();await down.tap();
  assert.equal(await positionValue.textContent(),'-5%, 5%');
  await resetFraming.tap();
  await page.evaluate(id=>pickScene(id),originalScene);
  assert.equal(await positionValue.textContent(),'5%, -5%','Returning to a scene restores its camera position');
  assert.equal(await zoomValue.textContent(),'90%');
  await right.evaluate(el=>{for(let i=0;i<20;i++)el.click()});
  assert(await right.isDisabled());
  assert.equal(await positionValue.textContent(),'50%, -5%');
  await left.evaluate(el=>{for(let i=0;i<25;i++)el.click()});
  assert(await left.isDisabled());
  assert.equal(await positionValue.textContent(),'-50%, -5%');
  assert(await stopCam.isEnabled(),'Position does not stop the camera');
  await stopCam.tap();
  await page.waitForFunction(()=>!document.getElementById('cameraVideo').srcObject&&!document.getElementById('rtrnCameraQuick').disabled);
  assert(await stopCam.isDisabled());
  await page.reload();
  assert.equal(await positionValue.textContent(),'-50%, -5%','Camera position persists across reloads');
  assert.equal(await zoomValue.textContent(),'90%','Scene zoom persists across reloads');
  await resetFraming.tap();
  assert.equal(await positionValue.textContent(),'0%, 0%');
  assert.equal(await zoomValue.textContent(),'100%');
  assert.equal(await page.locator('#cameraVideo').evaluate(el=>el.style.transform),'');
  assert(await page.locator('#rtrnAudioSetup').evaluate(el=>!el.open),'Audio setup starts collapsed');
  await page.locator('#rtrnVoiceMinus').tap();
  assert.equal(await page.locator('#rtrnVoiceLevel').textContent(),'95%');
  await page.locator('#rtrnVoicePlus').tap();
  assert.equal(await page.locator('#rtrnVoiceLevel').textContent(),'100%');
  await page.locator('#rtrnMusicPlus').tap();
  assert.equal(await page.locator('#rtrnMusicLevel').textContent(),'55%');
  await page.locator('#rtrnMusicMinus').tap();
  assert.equal(await page.locator('#rtrnMusicLevel').textContent(),'50%');
  await page.locator('#rtrnAudioSetup summary').tap();
  assert(await page.locator('#rtrnAudioInput').isVisible());
  await page.evaluate(()=>{
    const context=window.AudioContext||window.webkitAudioContext;
    const createCompressor=context.prototype.createDynamicsCompressor;
    context.prototype.createDynamicsCompressor=function(){
      const node=createCompressor.call(this);
      window.RTRNTestVoiceCompressor=node;
      context.prototype.createDynamicsCompressor=createCompressor;
      return node;
    };
    const media=navigator.mediaDevices;
    window.RTRNTestGetUserMedia=media.getUserMedia;
    media.getUserMedia=function(constraints){
      if(constraints.audio){
        window.RTRNTestMicConstraints=constraints.audio;
        return Promise.reject(new DOMException('Test microphone permission denied','NotAllowedError'));
      }
      return window.RTRNTestGetUserMedia.call(this,constraints);
    };
  });
  await page.locator('#rtrnAudioMicTest').tap();
  await page.waitForFunction(()=>document.getElementById('rtrnAudioStatus').textContent.includes('Test microphone permission denied')&&!document.getElementById('rtrnAudioMicTest').disabled);
  assert(await page.locator('#rtrnAudioMicStop').isDisabled());
  assert.equal(await page.locator('#rtrnAudioMeter').evaluate(el=>el.value),0);
  assert.deepEqual(await page.evaluate(()=>{const {autoGainControl,noiseSuppression,echoCancellation}=window.RTRNTestMicConstraints;return {autoGainControl,noiseSuppression,echoCancellation}}),{autoGainControl:false,noiseSuppression:false,echoCancellation:true},'Steady capture settings reach the browser');
  await page.evaluate(()=>delete window.RTRNTestMicConstraints);
  assert.equal(await page.evaluate(()=>window.RTRNTestVoiceCompressor.ratio.value),2,'Gentle compression reduces volume pumping');
  await voiceStudio.tap();
  await page.locator('#rtrnMicCompression').selectOption('off');
  assert.equal(await page.evaluate(()=>window.RTRNTestVoiceCompressor.ratio.value),1);
  await page.locator('#rtrnMicCompression').selectOption('strong');
  assert.equal(await page.evaluate(()=>window.RTRNTestVoiceCompressor.ratio.value),12);
  await page.locator('#rtrnMicCompression').selectOption('gentle');
  await voiceStudio.tap();
  await page.evaluate(()=>delete window.RTRNTestVoiceCompressor);
  await page.evaluate(()=>{navigator.mediaDevices.getUserMedia=window.RTRNTestGetUserMedia;delete window.RTRNTestGetUserMedia;});
  await page.locator('#rtrnAudioMicTest').tap();
  await page.waitForFunction(()=>document.getElementById('rtrnAudioMeter').value>0,null,{timeout:10000});
  await page.locator('#rtrnAudioMicStop').tap();
  assert.equal(await page.locator('#rtrnAudioMeter').evaluate(el=>el.value),0);
  await page.locator('#rtrnAudioSpeakerTest').tap();
  await page.waitForFunction(()=>document.getElementById('rtrnAudioStatus').textContent.includes('Test tone played'));
  await page.locator('#rtrnAudioSetup summary').tap();
  assert(await page.locator('#rtrnAudioSetup').evaluate(el=>!el.open));
  // A denied recording microphone must unlock both quick controls and permit retry.
  await page.evaluate(()=>{
    const media=navigator.mediaDevices;
    window.RTRNTestGetUserMedia=media.getUserMedia;
    media.getUserMedia=function(constraints){
      if(constraints.audio){
        window.RTRNTestRecordConstraints=constraints.audio;
        return Promise.reject(new DOMException('Test recording permission denied','NotAllowedError'));
      }
      return window.RTRNTestGetUserMedia.call(this,constraints);
    };
  });
  await startButton.tap();
  await page.waitForFunction(()=>document.getElementById('rtrnSaveFeedback').textContent.includes('Test recording permission denied')&&!document.getElementById('rtrnRecordQuick').disabled);
  assert.deepEqual(await page.evaluate(()=>{const {autoGainControl,noiseSuppression,echoCancellation}=window.RTRNTestRecordConstraints;return {autoGainControl,noiseSuppression,echoCancellation}}),{autoGainControl:false,noiseSuppression:false,echoCancellation:true},'Recording uses steady capture settings');
  await page.evaluate(()=>delete window.RTRNTestRecordConstraints);
  assert(await stopButton.isDisabled(),'Refused microphone permission does not start a recording');
  assert.match(await page.locator('#clockText').textContent(),/OFF AIR/);
  assert(await page.locator('#rtrnAudioInput').isEnabled(),'Microphone selection unlocks after recording failure');
  await page.evaluate(()=>{navigator.mediaDevices.getUserMedia=window.RTRNTestGetUserMedia;delete window.RTRNTestGetUserMedia;});
  console.log('Mobile camera and microphone refusal/retry checks passed.');
  await page.locator('#rtrnShowTitle').fill('Corina / Interview');
  // Simulate an encoder rejecting Full HD and HD; the real standard encoder must still record.
  await page.evaluate(()=>{
    const Original=window.MediaRecorder;window.RTRNQualityOriginal=Original;window.RTRNQualityAttempts=[];
    window.MediaRecorder=new Proxy(Original,{construct(target,args){
      const options=args[1],track=args[0].getVideoTracks()[0];window.RTRNQualityAttempts.push([options.videoBitsPerSecond,track.getSettings().width]);
      if(options.audioBitsPerSecond===192000)throw new DOMException('Test high bitrate unsupported','NotSupportedError');
      return Reflect.construct(target,args);
    }});
  });
  await startButton.tap();
  await stopButton.waitFor({state:'visible'});
  await page.waitForFunction(()=>!document.getElementById('rtrnStopRecordQuick').disabled,{},{timeout:15000});
  assert(await startButton.isDisabled());
  assert.match(await page.locator('#clockText').textContent(),/ON AIR/);
  assert(await page.locator('.clock-bug').evaluate(el=>el.classList.contains('rtrn-on-air')));
  await page.waitForFunction(()=>document.getElementById('rtrnHDStatus').dataset.backend==='rust-wasm',null,{timeout:10000});
  assert(await page.locator('#rtrnHDEnabled').isDisabled(),'Enhanced engine cannot be switched during a recording');
  assert(await page.locator('#rtrnRecordingQuality').isDisabled(),'Recording quality locks while recording');
  assert.deepEqual(await page.evaluate(()=>window.RTRNQualityAttempts.slice(0,3)),[[6000000,1920],[3600000,1280],[2400000,1280]],'Full HD rejection retries HD then Standard with matching canvas widths');
  assert.match(await page.locator('#rtrnQualityStatus').textContent(),/Compatibility fallback: Standard/);
  await page.evaluate(()=>{window.MediaRecorder=window.RTRNQualityOriginal;delete window.RTRNQualityOriginal;delete window.RTRNQualityAttempts;});
  assert(!await page.locator('#rtrnHDDuck').isChecked(),'Music ducking is opt-in');
  const stepVoice=(selector,count)=>page.locator(selector).evaluate((el,n)=>{for(let i=0;i<n;i++)el.click();},count);
  await page.waitForFunction(()=>window.RTRNRecorder.voiceLevel()>.001,null,{timeout:10000});
  await page.waitForFunction(()=>document.getElementById('rtrnHostMeter').value>0,null,{timeout:10000});
  await page.waitForFunction(()=>document.getElementById('rtrnCharacterVoice').dataset.backend==='worklet',null,{timeout:10000});
  await page.locator('#rtrnCharacterPreset').selectOption('robot');
  await page.waitForFunction(()=>window.RTRNRecorder.voiceLevel()>.001,null,{timeout:10000});
  assert(await stopButton.isEnabled(),'Changing voice keeps the active recording running');
  await page.locator('#rtrnCharacterPreset').selectOption('normal');
  await page.evaluate(()=>{for(let i=0;i<25;i++)document.getElementById('rtrnMicGainMinus').click()});
  assert.equal(await page.locator('#rtrnMicGainValue').textContent(),'0%');
  assert(await page.locator('#rtrnMicGainMinus').isDisabled());
  await page.waitForFunction(()=>window.RTRNRecorder.voiceLevel()<.00001,null,{timeout:5000});
  assert.equal(await page.locator('#rtrnMusicLevel').textContent(),'50%','Zero host input gain does not alter music');
  await page.evaluate(()=>document.getElementById('rtrnVoiceReset').click());
  await page.waitForFunction(()=>window.RTRNRecorder.voiceLevel()>.001,null,{timeout:10000});
  assert(await page.locator('#rtrnMicQuick').isVisible(),'Quick mic control is visible');
  await page.locator('#rtrnMicQuick').click();
  await page.waitForFunction(()=>window.RTRNRecorder.voiceLevel()<.00001,null,{timeout:5000});
  assert.equal(await page.locator('#rtrnMicQuick').getAttribute('aria-pressed'),'true');
  assert(await stopButton.isEnabled(),'Muting mic leaves recording active');
  await page.locator('#rtrnMicQuick').click();
  await page.waitForFunction(()=>window.RTRNRecorder.voiceLevel()>.001,null,{timeout:10000});
  await stepVoice('#rtrnVoiceMinus',21);
  await page.waitForFunction(()=>window.RTRNRecorder.voiceLevel()<.00001,null,{timeout:5000});
  assert.equal(await page.locator('#rtrnVoiceLevel').textContent(),'0%','Voice cannot go below zero');
  await stepVoice('#rtrnVoicePlus',45);
  await page.waitForFunction(()=>window.RTRNRecorder.voiceLevel()>.001,null,{timeout:10000});
  assert.equal(await page.locator('#rtrnVoiceLevel').textContent(),'200%','Voice boost stops at 200%');
  assert.equal(await page.locator('#rtrnMusicLevel').textContent(),'50%','Voice buttons must not change music');
  await page.waitForTimeout(1300);
  await stopButton.tap();
  assert.match(await page.locator('#clockText').textContent(),/OFF AIR/);
  await page.waitForFunction(()=>!document.getElementById('rtrnRecordQuick').disabled,{},{timeout:15000});
  assert(await stopButton.isDisabled());
  assert(await page.locator('#rtrnRecordingQuality').isEnabled(),'Recording quality unlocks after save');
  await page.evaluate(()=>{const q=document.getElementById('rtrnRecordingQuality');q.value='standard';q.dispatchEvent(new Event('change',{bubbles:true}));});
  assert(await page.locator('#rtrnVideoDownload').getAttribute('download'),'Finished recording has a downloadable file');
  assert((await page.locator('#rtrnVideoDownload').getAttribute('download')).startsWith('Corina-Interview-'),'Show title must be safe in the saved filename');
  // Verify the actual downloadable file, not only the presence of its link.
  async function verifySeekable(p){
    return p.evaluate(async()=>{
      const source=document.getElementById('rtrnVideoDownload').href;
      const v=document.createElement('video');v.muted=true;v.playsInline=true;
      function wait(event){return new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('Video '+event+' timed out')),10000);v.addEventListener(event,()=>{clearTimeout(t);resolve()},{once:true});v.addEventListener('error',()=>{clearTimeout(t);reject(Error('Video decode failed'))},{once:true})})}
      try{
        const loaded=wait('loadedmetadata');v.src=source;await loaded;
        if(!Number.isFinite(v.duration)||v.duration<=0)throw Error('Missing finite video duration');
        let seek=wait('seeked');v.currentTime=v.duration*.6;await seek;
        if(v.currentTime<=0)throw Error('Forward seek failed');
        seek=wait('seeked');v.currentTime=0;await seek;
        await v.play();await new Promise(r=>setTimeout(r,180));
        return v.currentTime>0&&!v.paused;
      }finally{v.pause();v.removeAttribute('src');v.load()}
    });
  }
  assert(await verifySeekable(page),'Downloaded mobile show supports rewind and replay');

  // The library must have a real persisted cover even when the phone cannot
  // automatically extract a thumbnail from a MediaRecorder download.
  await page.waitForFunction(()=>document.getElementById('rtrnReviewPlayer').poster.startsWith('data:image/jpeg'));
  const cover=await page.locator('#rtrnReviewPlayer').getAttribute('poster');
  const storedCover=await page.evaluate(async()=>{
    const db=await new Promise((ok,no)=>{const r=indexedDB.open('RTRN_Saved_Shows_V6',1);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
    try{const items=await new Promise((ok,no)=>{const r=db.transaction('shows').objectStore('shows').getAll();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});return items[0]?.poster;}finally{db.close()}
  });
  assert.equal(storedCover,cover,'Saved show cover survives browser storage');
  assert.equal(recordingDownloads,0,'Saving a recording must not start an unrequested duplicate download');
  assert.match(await page.locator('#rtrnRecordStatus').textContent(),/Show saved in this browser/);
  assert.match(await page.locator('#rtrnSaveFeedback').textContent(),/Show saved in this browser/,'The save result is visible below the preview');
  assert(await page.locator('#rtrnDownloadQuick').isVisible(),'The separate backup is visible below the preview');
  assert.equal(await page.locator('#rtrnDownloadQuick').getAttribute('download'),await page.locator('#rtrnVideoDownload').getAttribute('download'));
  const previewButton=page.locator('#rtrnPreviewQuick');
  const previewVideo=page.locator('#rtrnQuickPreviewVideo');
  assert(await previewButton.isVisible(),'Finished show has a direct preview');
  assert(await previewVideo.isHidden(),'Preview starts closed');
  await previewButton.tap();
  assert(await previewVideo.isVisible(),'Preview opens without leaving the studio');
  assert.equal(await previewVideo.getAttribute('src'),await page.locator('#rtrnDownloadQuick').getAttribute('href'),'Preview uses the exact downloadable recording');
  await page.waitForFunction(()=>document.getElementById('rtrnQuickPreviewVideo').readyState>=1);
  assert(await previewVideo.evaluate(v=>v.paused),'Preview does not autoplay');
  await previewButton.tap();
  assert(await previewVideo.isHidden(),'Close preview hides video');
  assert.equal(await previewVideo.getAttribute('src'),null,'Close releases the preview source');
  await page.locator('#rtrnOpenSavedQuick').tap();
  assert(await page.locator('#rtrnSavedSelect').isVisible(),'The saved library opens directly from the recording result');
  const savedCount=await page.locator('#rtrnSavedSelect option').count();
  assert.equal(savedCount,2,'One finished show is in the browser library');
  await page.locator('#mobileDock [data-mobile-target="stage"]').tap();
  const [mobileBackup]=await Promise.all([page.waitForEvent('download'),page.locator('#rtrnDownloadQuick').tap()]);
  assert.equal(mobileBackup.suggestedFilename(),await page.locator('#rtrnDownloadQuick').getAttribute('download'));
  assert.equal(recordingDownloads,1,'One tap makes one backup download');
  await page.locator('#mobileDock [data-mobile-target="settings"]').tap();
  await page.locator('#rtrnRecordingFold > summary').tap();
  assert(await page.locator('#rtrnVideoDownload').isVisible(),'The saved video download is reachable on a phone');
  await page.locator('#rtrnRecordingFold > summary').tap();

  // A full or unavailable browser library must leave a usable download under
  // the preview; it must never report a failed transaction as a saved show.
  await page.locator('#mobileDock [data-mobile-target="stage"]').tap();
  await page.evaluate(()=>{
    window.RTRNOriginalTransaction=IDBDatabase.prototype.transaction;
    IDBDatabase.prototype.transaction=function(store,mode,...args){
      if(this.name==='RTRN_Saved_Shows_V6'&&mode==='readwrite')throw new DOMException('Storage quota exceeded','QuotaExceededError');
      return window.RTRNOriginalTransaction.call(this,store,mode,...args);
    };
  });
  await startButton.tap();
  await page.waitForFunction(()=>!document.getElementById('rtrnStopRecordQuick').disabled,{},{timeout:15000});
  await page.waitForTimeout(1300);
  await stopButton.tap();
  await page.waitForFunction(()=>document.getElementById('rtrnSaveFeedback').textContent.includes('Could not save to the browser library'),{},{timeout:15000});
  assert(await page.locator('#rtrnDownloadQuick').isVisible(),'A failed browser save keeps the immediate download visible');
  assert(await page.locator('#rtrnOpenSavedQuick').isHidden(),'Failed browser saves must not claim a new library entry');
  await previewButton.tap();
  assert(await previewVideo.isVisible(),'A failed library save still allows a direct preview');
  assert.equal(await previewVideo.getAttribute('src'),await page.locator('#rtrnDownloadQuick').getAttribute('href'));
  await previewButton.tap();
  assert.equal(await page.locator('#rtrnSavedSelect option').count(),savedCount,'A rejected storage transaction did not add a show');
  assert.equal(recordingDownloads,1,'A failed browser save does not trigger a duplicate automatic download');
  const [failedSaveBackup]=await Promise.all([page.waitForEvent('download'),page.locator('#rtrnDownloadQuick').tap()]);
  assert.equal(failedSaveBackup.suggestedFilename(),await page.locator('#rtrnDownloadQuick').getAttribute('download'));
  assert.equal(recordingDownloads,2,'The failed save has a manual backup download');
  await page.evaluate(()=>{IDBDatabase.prototype.transaction=window.RTRNOriginalTransaction;delete window.RTRNOriginalTransaction});
  const coverInfo=await page.evaluate(async url=>{
    const image=new Image();image.src=url;await image.decode();
    const canvas=document.createElement('canvas');canvas.width=48;canvas.height=27;
    const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0,48,27);
    const data=ctx.getImageData(0,0,48,27).data;const colors=new Set();
    for(let i=0;i<data.length;i+=4)colors.add([data[i],data[i+1],data[i+2]].join(','));
    return {width:image.naturalWidth,colors:colors.size};
  },cover);
  assert.equal(coverInfo.width,480);assert(coverInfo.colors>30,'Cover contains a rendered scene, not a blank image');
  const dock = page.locator('#mobileDock');
  const targets = [['photos','#rtrnPhotoArea'],['library','#rtrnMusicArea'],['reactions','#audienceFold'],['scenes','#sceneFold'],['settings','#rtrnBroadcastArea'],['stage','.stage-panel']];
  for(const [target,selector] of targets){
    const button = dock.locator('[data-mobile-target="'+target+'"]');
    await button.tap();
    await page.waitForFunction(({selector,target})=>{
      const el=document.querySelector(selector),b=document.querySelector('[data-mobile-target="'+target+'"]');
      if(!el || !b || b.getAttribute('aria-pressed')!=='true' || el.hidden || el.inert || (el.tagName==='DETAILS'&&!el.open))return false;
      const r=el.getBoundingClientRect();return r.bottom>0 && r.top<innerHeight;
    },{selector,target},{timeout:6000});
    if(target==='photos'){
      await page.locator('#photoSavedFold summary').tap();
      assert(await page.locator('#photoUpload').isVisible(),'photo upload is accessible');
    }
    if(target==='library')assert(await page.locator('#musicUpload').isVisible(),'music upload is accessible');
    if(target==='reactions')assert(await page.locator('#birdsEffectButton').isVisible(),'bird effect is accessible');
    if(target==='scenes'){
      assert(await page.locator('#rtrnSceneSearch').isVisible(),'Mobile Scenes opens the docked scene search');
      assert.notEqual(await page.locator('.stage-panel').evaluate(el=>getComputedStyle(el).position),'sticky','The enlarged scene panel scrolls naturally');
    }
    if(target==='settings'){
      const guide=page.locator('#rtrnSelfInterviewHelp');
      assert.equal(await guide.evaluate(el=>el.open),false,'Self-interview guide starts closed');
      assert.equal(await page.locator('#rtrnBroadcastArea .controls').evaluate(el=>getComputedStyle(el).columnCount),'1');
      await page.locator('#rtrnHelpFold > summary').tap();
      await guide.locator('summary').tap();
      assert.equal(await guide.evaluate(el=>el.open),true);
      assert.match(await guide.textContent(),/Record your character first/);
      assert.match(await guide.textContent(),/Play answer/);
      await guide.locator('summary').tap();
      assert.equal(await guide.evaluate(el=>el.open),false);
      await page.locator('#rtrnHelpFold > summary').tap();
      const folds=page.locator('#rtrnBroadcastArea .controls > details.rtrn-broadcast-fold');
      assert.equal(await folds.count(),4,'Camera and guest settings have moved into the camera group');
      assert.equal(await page.locator('#rtrnBroadcastArea .controls > details[open]').count(),0);
      const headline=page.locator('#rtrnHeadlineFold'), camera=page.locator('#rtrnCameraFold');
      assert(await page.locator('#headlineInput').isHidden());
      await headline.locator('summary').tap();
      assert(await page.locator('#headlineInput').isVisible());
      const originalHeadline=await page.locator('#headlineInput').inputValue();
      await page.locator('#headlineInput').fill('Test headline');
      await camera.locator('summary').tap();
      assert.equal(await headline.evaluate(el=>el.open),true,'Opening camera must not close headline');
      assert(await page.locator('#cameraButton').isVisible());
      await headline.locator('summary').tap();
      assert(await page.locator('#headlineInput').isHidden());
      assert.equal(await camera.evaluate(el=>el.open),true);
      await headline.locator('summary').tap();
      assert.equal(await page.locator('#headlineInput').inputValue(),'Test headline');
      await page.locator('#headlineInput').fill(originalHeadline);
      await headline.locator('summary').tap();
      await camera.locator('summary').tap();
      assert.equal(await page.locator('#rtrnBroadcastArea .controls > details[open]').count(),0);
    }
    if(target==='stage')assert(await page.locator('#rtrnRecordQuick').isVisible(),'record shortcut is accessible');
    console.log('Mobile navigation passed:',target);
  }
  await page.waitForFunction(()=>{const img=document.getElementById('stageBackgroundImage');return img?.complete&&img.naturalWidth>0&&getComputedStyle(img).visibility==='visible'});
  assert(await page.locator('#stageBackgroundError').isHidden(),'Mobile scene background must load without error');
  await dock.locator('[data-mobile-target="scenes"]').tap();
  // The single-chair fireside camera must clear both mobile overlays and the fixed recording banner.
  await chooseScene(page,'cozy-1',true);
  await page.waitForFunction(()=>{
    const stage=document.getElementById('stage').getBoundingClientRect();
    const host=document.getElementById('cameraBox').getBoundingClientRect();
    const banner=document.getElementById('lowerThird').getBoundingClientRect();
    const ticker=document.getElementById('tickerBox').getBoundingClientRect();
    return stage.height>0&&host.height>=stage.height*.20&&host.bottom<=Math.min(banner.top,ticker.top,stage.top+stage.height*595/720)+1;
  });
  assert(await page.locator('#rtrnSecondBox').isHidden(),'Fireside must remain a one-chair scene');
  console.log('Mobile Cozy Fireside camera clears headline, ticker and recording banner.');
  // The original desk, news and window sets also keep their visible cameras above overlays.
  for(const [id,count] of [['original-podcast',1],['original-live',1],['news',2],['music',2],['window-washers',2],['window-grandma',2],['window-robber',2],['window-sunset',2],['window-rain',2],['window-snow',2],['sunset-tribute',2],['window-grandma-robber',2],['window-cart-skateboard',2],['window-weather',2]]){
    await chooseScene(page,id,true);
    if(count===2)await chooseAllSeats(page);
    await page.waitForFunction(count=>{
      const stage=document.getElementById('stage').getBoundingClientRect();
      const banner=document.getElementById('lowerThird').getBoundingClientRect();
      const ticker=document.getElementById('tickerBox').getBoundingClientRect();
      const limit=Math.min(banner.top,ticker.top,stage.top+stage.height*595/720);
      return stage.height>0&&['cameraBox','rtrnSecondBox'].slice(0,count).every(id=>{
        const el=document.getElementById(id),box=el.getBoundingClientRect();
        return !el.hidden&&box.width>0&&box.height>=stage.height*.12&&box.bottom<=limit+1;
      });
    },count,{timeout:6000});
    if(count===1)assert(await page.locator('#rtrnSecondBox').isHidden(),'Original desk must retain one host');
    console.log('Mobile desk/window camera clearance passed:',id);
  }
  // All guest seats share the same mobile and recording banner clearance.
  for(const [id,count] of [['cozy-2',2],['cozy-3',3],['cozy-4',4]]){
    await chooseScene(page,id,true);
    await chooseAllSeats(page);
    await page.waitForFunction(count=>{
      const stage=document.getElementById('stage').getBoundingClientRect();
      const banner=document.getElementById('lowerThird').getBoundingClientRect();
      const ticker=document.getElementById('tickerBox').getBoundingClientRect();
      const limit=Math.min(banner.top,ticker.top,stage.top+stage.height*595/720);
      const ids=['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4'].slice(0,count);
      return stage.height>0&&ids.every(id=>{
        const el=document.getElementById(id),box=el.getBoundingClientRect();
        return !el.hidden&&box.width>0&&box.height>=stage.height*.15&&box.bottom<=limit+1;
      });
    },count,{timeout:6000});
    if(id==='cozy-3'){
      const seats=await page.evaluate(()=>['cameraBox','rtrnSeatPlaceholder3','rtrnSecondBox'].map(id=>{
        const box=document.getElementById(id);
        return {x:parseFloat(box.style.left),y:parseFloat(box.style.top),width:parseFloat(box.style.width)};
      }));
      assert.deepEqual(seats.map(seat=>seat.x),[16.25,42.25,68.25],'Cozy Couch cameras should center on all three sofa cushions');
      assert(seats.every(seat=>seat.width===15.5&&seat.y>=44),'Cozy Couch cameras should sit lower on the sofa without losing mobile banner clearance: '+JSON.stringify(seats));
    }
    console.log('Mobile Cozy seat clearance passed:',id);
  }
  // Outdoor and lounge backgrounds retain every guest seat above preview/recording overlays.
  for(const [id,count] of [['beach',2],['mountain',2],['porch',2],['gazebo',3],['gazebo-branded',3],['purple-haze',2],['midnight',4],['stars',4]]){
    await chooseScene(page,id,true);
    await chooseAllSeats(page);
    await page.waitForFunction(count=>{
      const stage=document.getElementById('stage').getBoundingClientRect();
      const banner=document.getElementById('lowerThird').getBoundingClientRect();
      const ticker=document.getElementById('tickerBox').getBoundingClientRect();
      const limit=Math.min(banner.top,ticker.top,stage.top+stage.height*595/720);
      return stage.height>0&&['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4'].slice(0,count).every(id=>{
        const el=document.getElementById(id),box=el.getBoundingClientRect();
        return !el.hidden&&box.width>0&&box.height>=stage.height*.12&&box.bottom<=limit+1;
      });
    },count,{timeout:6000});
    console.log('Mobile outdoor seat clearance passed:',id);
  }
  for(const [id,filename,labels] of [['vintage-tea','vintage_tea_room.jpg',['Tea room — wall picture','Tea room — center table picture']],['vintage-man','vintage_good_old_days.jpg',['Wall picture 1','Wall picture 2','Wall picture 3','Wall picture 4']]]){
    await chooseScene(page,id,true);
    await page.waitForFunction(filename=>{const img=document.getElementById('stageBackgroundImage');return img?.src.endsWith(filename)&&img.complete&&img.naturalWidth>=1200&&img.naturalHeight>=675},filename);
    await page.locator('#rtrnSecondBox').waitFor({state:'visible'});
    const host=await page.locator('#cameraBox').boundingBox(),guest=await page.locator('#rtrnSecondBox').boundingBox();
    assert(host.x+host.width<guest.x,'Vintage camera boxes must not overlap');
    const expectedTop=id==='vintage-tea'?38:45;
    await page.waitForFunction(expected=>{
      const stage=document.getElementById('stage').getBoundingClientRect();
      const banner=document.getElementById('lowerThird').getBoundingClientRect();
      return ['cameraBox','rtrnSecondBox'].every(id=>{
        const box=document.getElementById(id).getBoundingClientRect(),top=(box.top-stage.top)/stage.height*100;
        return top>=3.5&&top<=expected+1&&box.height>=stage.height*.15&&box.bottom<=banner.top+1;
      });
    },expectedTop,{timeout:6000});
    await dock.locator('[data-mobile-target="photos"]').tap();
    const frameText=await page.locator('#wallFrameList').textContent();
    for(const label of labels)assert(frameText.includes(label),'Missing vintage photo slot: '+label);
    await dock.locator('[data-mobile-target="scenes"]').tap();
  }
  async function checkDance(p){
    const danceGroup=p.locator('#sceneList .scene-category[data-category="Dance Floors"]');
    assert.deepEqual(await danceGroup.locator('button[data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene)),danceAssets.map(([id])=>id));
    assert.equal(await p.locator('#sceneList .scene-category[data-category="Specialty Studios"] [data-scene^="dance-"]').count(),0);
    for(const [id,filename] of danceAssets){
      const width=22;
      const geometry=async boxes=>p.evaluate(boxes=>Object.fromEntries(boxes.map(key=>{
        const box=document.getElementById(key);
        return [key,{left:parseFloat(box.style.left),width:parseFloat(box.style.width),height:parseFloat(box.style.height)}];
      })),boxes);
      await chooseScene(p,id,p===page);
      await p.waitForFunction(filename=>{const img=document.getElementById('stageBackgroundImage');return img?.src.endsWith(filename)&&img.complete&&img.naturalWidth>=1200},filename);
      await p.waitForFunction(()=>{const stage=document.getElementById('stage'),host=document.getElementById('cameraBox'),banner=document.getElementById('lowerThird');const s=stage.getBoundingClientRect(),h=host.getBoundingClientRect();return stage.classList.contains('rtrn-dance')&&h.height>=s.height*.48&&h.height>h.width&&h.bottom<=banner.getBoundingClientRect().top+1});
      assert(await p.locator('#rtrnSecondBox').isHidden());
      const solo=(await geometry(['cameraBox'])).cameraBox;
      assert.equal(solo.width,width,'Solo dance width for '+id);
      assert.equal(solo.left+solo.width/2,50,'Solo framing remains centered');
      assert(await p.locator('#rtrnSeatQuick').isEnabled());
      await chooseAllSeats(p);
      await p.waitForFunction(()=>{
        const stage=document.getElementById('stage').getBoundingClientRect();
        const host=document.getElementById('cameraBox').getBoundingClientRect();
        const guest=document.getElementById('rtrnSecondBox').getBoundingClientRect();
        const banner=document.getElementById('lowerThird').getBoundingClientRect();
        return guest.width>0&&guest.height>guest.width&&host.height>host.width&&Math.abs(host.width-guest.width)<2&&Math.abs(host.height-guest.height)<2&&host.right+stage.width*.05<=guest.left&&guest.right<=stage.right&&Math.max(host.bottom,guest.bottom)<=banner.top+1;
      });
      const duo=await geometry(['cameraBox','rtrnSecondBox']);
      for(const [box,center] of [[duo.cameraBox,31],[duo.rtrnSecondBox,69]]){
        assert.equal(box.width,width,'Duo dance width for '+id);
        assert.equal(box.left+box.width/2,center,'Duo framing keeps the established centers');
        assert(Math.abs(box.height-solo.height)<.2,'Narrower dance boxes keep the full solo framing height');
      }
      assert.equal(await p.locator('#rtrnSecondVideo').evaluate(el=>getComputedStyle(el).objectFit),'contain');
      assert.equal(await p.locator('#cameraVideo').evaluate(el=>getComputedStyle(el).objectFit),'contain');
      for(const id of ['cameraVideo','rtrnSecondVideo'])assert.equal(await p.locator('#'+id).evaluate(el=>getComputedStyle(el).maxWidth),'none','Full-height video may extend horizontally within the clipped dance box');
      await p.locator('#cameraMode').evaluate(el=>{el.value='cutout';el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))});
      await p.waitForFunction(()=>document.getElementById('cameraBox').classList.contains('cutout'));
      assert.equal(await p.locator('#cameraBox').evaluate(el=>getComputedStyle(el).borderTopWidth),'0px');
      assert.equal(await p.locator('#rtrnSecondBox').evaluate(el=>getComputedStyle(el).borderTopWidth),'0px');
      await p.locator('#cameraMode').evaluate(el=>{el.value='frame';el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))});
      await p.waitForFunction(()=>!document.getElementById('cameraBox').classList.contains('cutout'));
      await p.locator('#rtrnSeatQuick').selectOption('1');
      await p.waitForFunction(()=>{const s=document.getElementById('stage').getBoundingClientRect(),h=document.getElementById('cameraBox').getBoundingClientRect();return document.getElementById('rtrnSecondBox').hidden&&Math.abs(h.left+h.width/2-s.left-s.width/2)<2});
    }
  }
  await dock.locator('[data-mobile-target="scenes"]').tap();
  await checkDance(page);
  // Rotate/resize the preview and exercise headline/ticker independently on a narrow phone.
  for(const [scene,count] of [['vintage-tea',2],['dance-retro',2],['stars',4]]){
    await chooseScene(page,scene,true);
    await chooseAllSeats(page);
    for(const [width,height] of [[320,640],[844,390],[390,844]]){
      await page.setViewportSize({width,height});
      for(const [banner,ticker] of [[true,true],[false,true],[true,false],[false,false],[true,true]]){
        await page.evaluate(({banner,ticker})=>{
          for(const [id,on] of [['bannerToggle',banner],['tickerToggle',ticker]]){
            const el=document.getElementById(id);
            if(el.checked!==on){el.checked=on;el.dispatchEvent(new Event('change',{bubbles:true}));}
          }
        },{banner,ticker});
        await page.waitForFunction(({count,banner,ticker})=>{
          const stage=document.getElementById('stage').getBoundingClientRect();
          if(stage.height<=0)return false;
          let limit=stage.bottom;
          for(const [id,on,y] of [['lowerThird',banner,595],['tickerBox',ticker,683]]){
            const el=document.getElementById(id),visible=getComputedStyle(el).display!=='none';
            if(visible!==on)return false;
            if(on)limit=Math.min(limit,el.getBoundingClientRect().top,stage.top+stage.height*y/720);
          }
          return ['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4'].slice(0,count).every(id=>{
            const el=document.getElementById(id),box=el.getBoundingClientRect();
            return !el.hidden&&box.width>0&&box.height>0&&box.bottom<=limit+1;
          });
        },{count,banner,ticker},{timeout:6000});
      }
    }
    console.log('Mobile resized recording overlay clearance passed:',scene);
  }
  assert.deepEqual(errors,[],'No uncaught browser errors');
  await mobile.close();
  const desktopContext = await browser.newContext({viewport:{width:1440,height:900},acceptDownloads:true});
  const desktop = await desktopContext.newPage();
  const desktopErrors=[];
  desktop.on('pageerror',error=>desktopErrors.push(error.message));
  await desktop.goto(url);
  console.log('Desktop start:',await desktop.url(),await desktop.title(),
    'broadcast tab count:',await desktop.locator('#rtrnBroadcastTab').count(),
    'page errors:',desktopErrors);
  async function downloadedMedia(download){
    const file=await download.path();
    const metadata=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','format=duration:stream=codec_type,width,height','-of','json',file],{encoding:'utf8'}));
    assert(metadata.streams?.some(s=>s.codec_type==='video'),'Downloaded file has a video stream');
    assert(metadata.streams?.some(s=>s.codec_type==='audio'),'Downloaded file has an audio stream');
    assert(Number(metadata.format?.duration)>0,'Downloaded file has a finite duration');
    const video=metadata.streams.find(s=>s.codec_type==='video');
    return {file,duration:Number(metadata.format.duration),width:video.width,height:video.height};
  }
  function peakAudio(file){
    const result=spawnSync('ffmpeg',['-v','info','-i',file,'-af','volumedetect','-vn','-f','null','-'],{encoding:'utf8'});
    assert.equal(result.status,0,'FFmpeg can decode the downloaded audio');
    const peak=result.stderr.match(/max_volume:\s*(-?\d+(?:\.\d+)?|-inf) dB/);
    if(!peak&&/n_samples:\s*0/.test(result.stderr))return -Infinity;
    assert(peak,'Recorded audio has a measurable peak');
    return Number(peak[1]);
  }
  const recordFoldForQA=desktop.locator('#rtrnRecordingFold');
  await desktop.locator('#rtrnBroadcastTab').click();
  await recordFoldForQA.locator(':scope > summary').click();
  for(const [title,silent] of [['RTRN voice verification',false],['RTRN silent verification',true]]){
    await desktop.locator('#rtrnRecordingQuality').selectOption(silent?'fullhd':'standard');
    await desktop.locator('#rtrnSilentRecording').setChecked(silent);
    await desktop.locator('#rtrnShowTitle').fill(title);
    await desktop.locator('#rtrnRecordQuick').click();
    await desktop.waitForFunction(()=>!document.getElementById('rtrnStopRecordQuick').disabled,null,{timeout:15000});
    await desktop.waitForTimeout(silent?1600:2600);
    await desktop.locator('#rtrnStopRecordQuick').click();
    await desktop.waitForFunction(()=>document.getElementById('rtrnSaveFeedback').textContent.includes('Show saved in this browser'),null,{timeout:20000});
    assert(await desktop.locator('#rtrnDownloadQuick').isVisible(),'Every finished show keeps a manual backup download');
    const [download]=await Promise.all([desktop.waitForEvent('download'),desktop.locator('#rtrnDownloadQuick').click()]);
    const media=await downloadedMedia(download);
    assert(media.duration>1,`Recording ${title} has nonzero duration`);
    assert.deepEqual([media.width,media.height],silent?[1920,1080]:[1280,720],`Downloaded recording ${title} has the selected resolution`);
    const peak=peakAudio(media.file);
    if(silent)assert(peak===-Infinity||peak<=-60,`Silent mode captured unexpected sound: ${peak} dB`);
    else assert(peak>-60,`Microphone was missing from saved audio: ${peak} dB`);
    console.log(`Decoded recording ${title}: ${media.duration.toFixed(2)}s, audio peak ${peak} dB.`);
  }
  assert.equal(await desktop.locator('#rtrnSavedSelect option').count(),3,'Two consecutive shows survive in the library');
  await desktop.reload();
  await desktop.waitForFunction(()=>document.getElementById('rtrnSavedSelect').options.length===3);
  assert.equal(await desktop.locator('#rtrnSavedSelect option').count(),3,'Both saved shows survive a browser refresh');
  const originalShowId=await desktop.locator('#rtrnSavedSelect option').evaluateAll(options=>options.find(o=>o.textContent.includes('RTRN-voice-verification'))?.value);
  assert(originalShowId,'The first finished show remains selectable');
  await desktop.locator('#rtrnBroadcastTab').click();
  await desktop.locator('#rtrnSavedShowsFold > summary').click();
  await desktop.locator('#rtrnVideoEditorFold > summary').click();
  await desktop.locator('#rtrnSavedSelect').selectOption(originalShowId);
  await desktop.waitForFunction(()=>document.getElementById('rtrnReviewPlayer').readyState>=1);
  assert((await desktop.locator('#rtrnReviewPlayer').getAttribute('poster'))?.startsWith('data:image/jpeg'),'Saved show reload restores its thumbnail');
  const sourceDuration=await desktop.locator('#rtrnReviewPlayer').evaluate(v=>v.duration);
  assert(sourceDuration>2,'Saved show is playable after refresh');
  await desktop.locator('#rtrnReviewPlayer').evaluate(v=>{v.currentTime=.4});
  await desktop.locator('#rtrnMarkStart').click();
  await desktop.locator('#rtrnReviewPlayer').evaluate(v=>{v.currentTime=.9});
  await desktop.locator('#rtrnMarkEnd').click();
  assert.equal(await desktop.locator('#rtrnEditStart').inputValue(),'0.4');
  assert.equal(await desktop.locator('#rtrnEditEnd').inputValue(),'0.9');
  for(const mode of ['bleep','cut']){
    await desktop.locator(mode==='bleep'?'#rtrnBleepSelection':'#rtrnCutSelection').click();
    const [edited]=await Promise.all([desktop.waitForEvent('download',{timeout:30000}),desktop.locator('#rtrnExportEdited').click()]);
    await desktop.waitForFunction(()=>document.getElementById('rtrnShowLibStatus').textContent.includes('Edited copy exported'),null,{timeout:30000});
    const media=await downloadedMedia(edited);
    assert(peakAudio(media.file)>-60,`Edited ${mode} copy lost its audio`);
    if(mode==='cut')assert(media.duration<sourceDuration-.15,`Cut export did not shorten the show: ${media.duration} versus ${sourceDuration}`);
    else assert(Math.abs(media.duration-sourceDuration)<.8,'Bleep export changed show duration unexpectedly');
    console.log(`Decoded ${mode} export: ${media.duration.toFixed(2)}s.`);
  }
  assert.equal(await desktop.locator('#rtrnSavedSelect option').count(),5,'Both edited copies are saved beside the originals');
  assert(await desktop.locator(`#rtrnSavedSelect option[value="${originalShowId}"]`).count(),'Editing preserves the original recording');
  console.log('Consecutive voice/silent recordings, refresh, downloadable audio and editor exports passed.');
  await desktop.reload();
  // Force the WebM path even on browsers that prefer MP4 for studio recording.
  const webm=await desktop.evaluate(async()=>{
    const canvas=document.createElement('canvas');canvas.width=160;canvas.height=90;
    const ctx=canvas.getContext('2d'),stream=canvas.captureStream(12);
    const rec=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8'}),chunks=[];
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    const done=new Promise(r=>rec.onstop=r);
    rec.start(200);
    for(let i=0;i<15;i++){ctx.fillStyle=i%2?'purple':'green';ctx.fillRect(0,0,160,90);await new Promise(r=>setTimeout(r,85))}
    rec.stop();await done;stream.getTracks().forEach(t=>t.stop());
    const raw=new Blob(chunks,{type:rec.mimeType}),fixed=await window.RTRNFinalizeShow(raw);
    const link=document.getElementById('rtrnVideoDownload');link.href=URL.createObjectURL(fixed);
    return {raw:raw.size,fixed:fixed.size};
  });
  assert(webm.fixed>0&&webm.raw>0,'Finalized WebM has video data');
  assert(await verifySeekable(desktop),'Finalized WebM supports finite duration, seek, and replay');
  await desktop.locator('#rtrnVideoDownload').evaluate(link=>{link.download='RTRN-backup-test.webm';link.hidden=false});
  await desktop.locator('#rtrnBroadcastTab').click();
  await desktop.locator('#rtrnRecordingFold > summary').click();
  assert(await desktop.locator('#rtrnVideoDownload').isVisible(),'The saved video download is reachable on desktop');
  const [savedFile]=await Promise.all([desktop.waitForEvent('download'),desktop.locator('#rtrnVideoDownload').click()]);
  assert.equal(savedFile.suggestedFilename(),'RTRN-backup-test.webm');
  assert((await readFile(await savedFile.path())).length>0,'Download contains recorded video bytes');
  await desktop.reload();
  await checkQuickControls(desktop);
  assert(await desktop.locator('#rtrnCameraQuick').isVisible());
  assert(await desktop.locator('#rtrnCameraStopQuick').isVisible());
  assert.equal(await desktop.locator('details[open]').count(),0,'All expandable sections start closed on desktop');
  await desktop.locator('#rtrnPhotoTab').click();
  assert(await desktop.locator('#rtrnPhotoArea').isVisible());
  await desktop.locator('#rtrnMusicTab').click();
  assert(await desktop.locator('#rtrnMusicArea').isVisible());
  // Real playable WAV fixtures: rapid track changes, Stop during loading, and
  // exclusive music across same-origin studio tabs.
  await desktop.evaluate(async()=>{
    const sampleRate=8000, samples=sampleRate*12, bytes=new Uint8Array(44+samples*2), v=new DataView(bytes.buffer);
    for(const [offset,text] of [[0,'RIFF'],[8,'WAVE'],[12,'fmt '],[36,'data']])for(let i=0;i<text.length;i++)bytes[offset+i]=text.charCodeAt(i);
    v.setUint32(4,36+samples*2,true);v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sampleRate,true);v.setUint32(28,sampleRate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);v.setUint32(40,samples*2,true);
    for(const [name,hz] of [['Exclusive A.wav',220],['Exclusive B.wav',440]]){for(let i=0;i<samples;i++)v.setInt16(44+i*2,Math.round(5000*Math.sin(2*Math.PI*hz*i/sampleRate)),true);await window.RTRNMediaLibrary.addFile('music',new File([bytes],name,{type:'audio/wav'}));}
  });
  await desktop.reload();
  async function openSongs(p){
    await p.locator('#rtrnMusicTab').click();
    await p.locator('#mediaLibraryFold').evaluate(el=>{el.open=true});
    await p.locator('#musicPlaylistFold').evaluate(el=>{el.open=true});
    await p.locator('#musicList').waitFor({state:'visible'});
  }
  await openSongs(desktop);
  const playTrack=(p,name)=>p.locator('#musicList .media-card').filter({hasText:name}).getByRole('button',{name:'▶ Play',exact:true});
  await playTrack(desktop,'Exclusive A.wav').waitFor({state:'attached'});
  // The small picker uses the same local library and keeps its chosen song
  // and queue while closing the fold or docking into the Director panel.
  const songFold=desktop.locator('#rtrnSongPicker'),songTrack=desktop.locator('#rtrnMusicCueTrack');
  assert(!await songFold.evaluate(el=>el.open),'Song list starts collapsed');
  assert(await songTrack.isHidden());
  await songFold.locator(':scope > summary').click();
  await desktop.locator('#rtrnMusicCueSearch').fill('Exclusive B.wav');
  await songTrack.locator('option').filter({hasText:'Exclusive B.wav'}).waitFor({state:'attached'});
  const songId=await songTrack.locator('option').filter({hasText:'Exclusive B.wav'}).getAttribute('value');
  await songTrack.selectOption(songId);
  await desktop.locator('#rtrnMusicCueAdd').click();
  await desktop.locator('#rtrnMusicCuePlay').click();
  await desktop.waitForFunction(()=>document.getElementById('nowPlaying').textContent.includes('Exclusive B.wav')&&!document.getElementById('musicPlayer').paused);
  await songFold.locator(':scope > summary').click();
  assert(await songTrack.isHidden(),'Song picker collapses without interrupting the chosen track');
  assert(await desktop.locator('#rtrnMusicCueQueue').evaluate(el=>[...el.options].some(o=>o.value!=='')));
  await songFold.locator(':scope > summary').click();
  assert.equal(await songTrack.inputValue(),songId,'Song selection is retained');
  await desktop.locator('#rtrnMusicQueueEdit > summary').click();
  await desktop.locator('#rtrnMusicQueueClear').click();
  await desktop.locator('#rtrnMusicQueueEdit > summary').click();
  await desktop.locator('#rtrnMusicCueSearch').fill('');
  await songFold.locator(':scope > summary').click();
  await desktop.locator('#rtrnStopMusicQuick').click();
  console.log('Compact song picker: search, choose, play, queue and collapse passed.');
  await playTrack(desktop,'Exclusive B.wav').waitFor({state:'visible'});
  await playTrack(desktop,'Exclusive A.wav').click();
  await desktop.waitForFunction(()=>!document.getElementById('musicPlayer').paused);
  // Exercise the actual Next and Previous buttons while music is playing.
  await desktop.locator('#rtrnAudioSetup').evaluate(el=>{el.open=true});
  await desktop.locator('#rtrnAudioSpeakerTest').click();
  await desktop.waitForFunction(()=>document.getElementById('rtrnAudioStatus').textContent.includes('Test tone played'));
  await desktop.locator('#rtrnAudioSetup').evaluate(el=>{el.open=false});
  await desktop.evaluate(()=>{window.oldMusicPlayer=document.getElementById('musicPlayer');window.RTRNRecorder.connectAudio(window.oldMusicPlayer)});
  await desktop.locator('#musicNext').click();
  await desktop.waitForFunction(()=>document.getElementById('nowPlaying').textContent.includes('Exclusive B.wav')&&!document.getElementById('musicPlayer').paused);
  assert(await desktop.evaluate(()=>{const old=window.oldMusicPlayer,p=document.getElementById('musicPlayer');return old!==p&&!old.isConnected&&old.paused&&old.muted&&!old.getAttribute('src')&&document.querySelectorAll('#musicPlayer').length===1}),'Next fully retires the prior audio pipeline');
  await desktop.evaluate(()=>{window.oldMusicPlayer=document.getElementById('musicPlayer')});
  await desktop.locator('#musicPrev').click();
  await desktop.waitForFunction(()=>document.getElementById('nowPlaying').textContent.includes('Exclusive A.wav')&&!document.getElementById('musicPlayer').paused);
  assert(await desktop.evaluate(()=>{const old=window.oldMusicPlayer;return !old.isConnected&&old.paused&&old.muted&&!old.getAttribute('src')}),'Previous fully retires the prior audio pipeline');
  // A second independent playback source must not survive Stop Music.
  await desktop.evaluate(async()=>{
    const url=document.getElementById('musicPlayer').src;
    const extra=document.createElement('audio');extra.src=url;extra.loop=true;document.body.append(extra);window.extraMusic=extra;
    await extra.play();
    const orphan=document.createElement('audio');orphan.src=url;orphan.loop=true;document.body.append(orphan);
    window.RTRNRecorder.connectAudio(orphan);await orphan.play();orphan.remove();window.orphanMusic=orphan;
  });
  await desktop.locator('#rtrnStopMusicQuick').click();
  assert(await desktop.evaluate(()=>document.getElementById('musicPlayer').paused&&window.extraMusic.paused&&window.orphanMusic.paused&&!window.orphanMusic.getAttribute('src')),'Stop Music silences independent and detached sources');
  await desktop.evaluate(()=>{window.extraMusic.remove();delete window.extraMusic;delete window.orphanMusic;});

  await desktop.evaluate(()=>{const cards=[...document.querySelectorAll('#musicList .media-card')];for(const name of ['Exclusive A.wav','Exclusive B.wav'])cards.find(c=>c.textContent.includes(name)).querySelector('button').click()});
  await desktop.waitForFunction(()=>document.getElementById('nowPlaying').textContent.includes('Exclusive B.wav')&&!document.getElementById('musicPlayer').paused);
  await desktop.evaluate(()=>{[...document.querySelectorAll('#musicList .media-card')].find(c=>c.textContent.includes('Exclusive A.wav')).querySelector('button').click();document.getElementById('rtrnStopMusicQuick').click()});
  await desktop.waitForTimeout(300);
  assert(await desktop.locator('#musicPlayer').evaluate(el=>el.paused&&el.currentTime===0),'Stop cancels pending track');
  await playTrack(desktop,'Exclusive A.wav').click();
  await desktop.waitForFunction(()=>!document.getElementById('musicPlayer').paused);
  const musicTab=await desktopContext.newPage();await musicTab.goto(url);
  await openSongs(musicTab);
  await playTrack(musicTab,'Exclusive B.wav').waitFor({state:'visible'});
  await playTrack(musicTab,'Exclusive B.wav').click();
  await musicTab.waitForFunction(()=>!document.getElementById('musicPlayer').paused);
  await desktop.waitForFunction(()=>document.getElementById('musicPlayer').paused);
  await desktop.locator('#rtrnStopMusicQuick').evaluate(el=>el.click());
  await musicTab.waitForFunction(()=>document.getElementById('musicPlayer').paused&&document.getElementById('musicPlayer').currentTime===0);
  await musicTab.close();
  await desktop.reload();
  assert.equal(await desktop.locator('details[open]').count(),0,'Remembered workspaces still start collapsed after reload');
  await desktop.locator('#mediaLibraryFold > summary').click();
  assert.equal(await desktop.locator('#mediaLibraryFold').evaluate(el=>el.open),true);
  await desktop.locator('#mediaLibraryFold > summary').click();
  assert.equal(await desktop.locator('#mediaLibraryFold').evaluate(el=>el.open),false);
  assert(await desktop.locator('#rtrnRecordQuick').isVisible());
  await desktop.locator('#sceneFold > summary').click();
  assert.equal(await desktop.locator('#sceneList .scene-category[open]').count(),0,'All scene categories start closed on desktop');
  assert.deepEqual(await desktop.locator('#sceneList .scene-category').evaluateAll(nodes=>nodes.map(node=>node.dataset.category)),
    ['News Casting Studios','Five-Seat Studios','Head Shots','DJ Party Studios','Cozy Studios','Outdoor Studios','Car Scenes','Fast Food','Dance Floors','Specialty Studios','Weather Studios','Comedy & Animated Scenes'],
    'All built-in scene groups are listed in order');
  assert.deepEqual(await desktop.locator('#sceneList .scene-category[data-category="Fast Food"] button[data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene)),['twilight-taco-stand','retro-ice-cream-parlor','sidewalk-hot-dog-stand','novas-fry-truck','midnight-drive-thru','grocery-checkout','pizza-arcade-ball-pit','retro-burger-counter','crispy-chicken-counter','sub-sandwich-shop','donut-breakfast-shop','coffee-drive-thru','pizza-slice-counter','fish-and-chips-counter','burrito-food-truck','breakfast-drive-thru','noodle-takeout-counter','pretzel-mall-kiosk']);
  const newsCastingIds=['original-podcast','original-live','news','podcast','guest','friday-night-sports-booth'];
  const newsCasting=desktop.locator('#sceneList .scene-category[data-category="News Casting Studios"]');
  assert.match(await newsCasting.locator('summary').textContent(),/^News Casting Studios/);
  assert.deepEqual(await newsCasting.locator('button[data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene)),newsCastingIds);
  await desktop.locator('#rtrnSceneSearch').fill('News Casting Studios');
  assert.deepEqual(await desktop.locator('#sceneList [data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene)),newsCastingIds);
  await desktop.locator('#rtrnSceneSearch').fill('burger counter');
  assert.deepEqual(await desktop.locator('#sceneList [data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene)),['retro-burger-counter']);
  await desktop.locator('#rtrnSceneSearch').fill('pigeon');
  assert.deepEqual(await desktop.locator('#sceneList [data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene)),['comedy','window-grandma','window-robber']);
  assert.equal(await desktop.locator('#sceneList .scene-category[open]').count(),1,'Search expands the result group');
  await desktop.locator('#rtrnSceneSearch').fill('');
  await chooseScene(desktop,'news');
  await desktop.locator('#sceneList button[data-scene="news"]').locator('xpath=..').locator('.scene-favorite').click();
  await desktop.locator('#rtrnSceneFavoritesOnly').check();
  assert.deepEqual(await desktop.locator('#sceneList [data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene)),['news']);
  await desktop.locator('#rtrnSceneFavoritesOnly').uncheck();
  assert.deepEqual(await desktop.evaluate(()=>JSON.parse(localStorage.getItem('rtrn-v6-scene-favorites'))),['news']);
  const beforeIgnoredMessage=await desktop.locator('#sceneFoldCurrent').textContent();
  await desktop.evaluate(()=>window.postMessage({kind:'state',value:{scene:'comedy',headline:'Untrusted message'}},location.origin));
  await desktop.waitForTimeout(50);
  assert.equal(await desktop.locator('#sceneFoldCurrent').textContent(),beforeIgnoredMessage,'Untrusted window messages cannot change the studio');
  await checkDance(desktop);
  const ids=await desktop.locator('#sceneList [data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene));
  assert.equal(ids.filter(id=>id.startsWith('holiday-')).length,0);
  for(const id of ['original-podcast','original-live','news','podcast','guest','music','comedy','cozy-1','cozy-2','cozy-3','cozy-4','window-washers','window-grandma','window-robber','window-sunset','window-weather','window-rain','window-snow','sunset-tribute','window-grandma-robber','window-cart-skateboard','beach','mountain','creek','mothership-sidewalk','spaceship-cockpit','castle-after-dark','medieval-round-table','office-boardroom','public-town-hall','space-mission-council','country-backwoods-meeting','garden-council-meeting','midnight-rooftop-meeting','private-jet-meeting','viking-council','secret-bunker-meeting','underwater-council','wild-west-roundtable','millionaire-yacht-meeting','enchanted-forest-council','luxury-train-meeting','redneck-garage-council','grandmas-kitchen-council','alien-earth-committee','clown-boardroom','last-five-survivors','judgment-day-council','rv-park-committee','pirate-captains-council','dj-neon-nightclub','dj-beach-sunset','dj-rooftop-skyline','dj-retro-disco','dj-warehouse-rave','dj-festival-mainstage','dj-space-station','dj-country-barn','secret-library','rose-courtyard','recognition-comedy-stage','green-room-lounge','gothic-fireside','midnight-crystal-lounge','rainy-record-loft','snowy-cabin-porch','thunderstorm-diner','northern-lights-campfire','summer-fishing-lake','offroad-ridge-jump','limo-after-dark','white-horses-buggy','super-beetle-parade','clown-car-fire-ring','rubber-duck-car-wash','sidecar-sunday','drive-in-movie','times-square','freeway-billboard','movie-theater','petty-court','the-returns-desk','worst-job-interview','bark-speedway','turn-four-speedway','hot-dog-limo','twilight-taco-stand','retro-ice-cream-parlor','sidewalk-hot-dog-stand','novas-fry-truck','midnight-drive-thru','grocery-checkout','pizza-arcade-ball-pit','retro-burger-counter','high-noon-saloon','abandoned-house','submarine-reef-dive','helicopter-lake-tour','porch','gazebo','gazebo-branded','purple-haze','midnight','stars','vintage-tea','vintage-man',...danceAssets.map(([id])=>id)])assert(ids.includes(id),'Missing '+id);
  for(const id of ids){
    await chooseScene(desktop,id);
    try{
      await desktop.waitForFunction(id=>{
        const image=document.getElementById('stageBackgroundImage');
        // Both the stage decoration and costume control can also carry data-scene.
        // The catalog button is the authoritative selected-scene indicator.
        return document.querySelector(`#sceneList button[data-scene="${id}"]`)?.classList.contains('active')&&image?.complete&&image.naturalWidth>0&&document.getElementById('stageBackgroundError').hidden;
      },id,{timeout:10000});
    }catch(error){
      const info=await desktop.evaluate(()=>({selected:document.getElementById('sceneStatus')?.textContent,image:document.getElementById('stageBackgroundImage')?.getAttribute('src')?.slice(0,200),width:document.getElementById('stageBackgroundImage')?.naturalWidth}));
      throw new Error('Scene '+id+' did not load: '+JSON.stringify(info),{cause:error});
    }
  }
  console.log('All '+ids.length+' built-in scenes loaded in Chromium.');
  await chooseScene(desktop,'medieval-round-table');
  await desktop.waitForFunction(()=>window.RTRNSeatCount()===5&&document.getElementById('stageBackgroundImage').naturalWidth>0);
  const roundSeatIds=['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4','rtrnSeatPlaceholder5'];
  for(const id of roundSeatIds)assert(await desktop.locator('#'+id).isVisible(),'Round Table seat visible: '+id);
  const roundBounds=await Promise.all(roundSeatIds.map(id=>desktop.locator('#'+id).boundingBox()));
  const sortedSeats=roundBounds.sort((a,b)=>a.x-b.x);
  for(let i=1;i<sortedSeats.length;i++)assert(sortedSeats[i-1].x+sortedSeats[i-1].width<=sortedSeats[i].x+1,'Round Table seats must not overlap');
  assert(await desktop.locator('#rtrnGuestTools5').evaluate(el=>!el.hidden),'Fourth guest has source controls');
  await desktop.locator('#rtrnSeatQuick').selectOption('1');
  for(const id of roundSeatIds.slice(1))assert(!await desktop.locator('#'+id).isVisible(),'Solo hides '+id);
  await chooseAllSeats(desktop);
  for(const id of roundSeatIds)assert(await desktop.locator('#'+id).isVisible(),'Five people restores '+id);
  for(const n of [2,3,4,5,1]){
    await desktop.locator('#rtrnSeatQuick').selectOption(String(n));
    assert.equal(await desktop.evaluate(()=>window.RTRNVisibleSeatCount()),n);
    for(let i=0;i<roundSeatIds.length;i++)assert.equal(await desktop.locator('#'+roundSeatIds[i]).isVisible(),i<n,'Exact round-table seat count '+n);
  }
  await desktop.locator('#rtrnSeatUp').click();assert.equal(await desktop.locator('#rtrnSeatQuick').inputValue(),'2');
  await desktop.locator('#rtrnSeatDown').click();assert.equal(await desktop.locator('#rtrnSeatQuick').inputValue(),'1');
  assert(await desktop.locator('#rtrnSeatDown').isDisabled());
  await desktop.locator('#rtrnSeatQuick').selectOption('5');assert(await desktop.locator('#rtrnSeatUp').isDisabled());
  const fiveSceneIds=['medieval-round-table','office-boardroom','public-town-hall','space-mission-council','country-backwoods-meeting','garden-council-meeting','midnight-rooftop-meeting','private-jet-meeting','viking-council','secret-bunker-meeting','underwater-council','wild-west-roundtable','millionaire-yacht-meeting','enchanted-forest-council','luxury-train-meeting','redneck-garage-council','grandmas-kitchen-council','alien-earth-committee','clown-boardroom','last-five-survivors','judgment-day-council','rv-park-committee','pirate-captains-council'];
  assert.deepEqual(await desktop.locator('#sceneList .scene-category[data-category="Five-Seat Studios"] button[data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene)),fiveSceneIds);
  const djSceneIds=['dj-neon-nightclub','dj-beach-sunset','dj-rooftop-skyline','dj-retro-disco','dj-warehouse-rave','dj-festival-mainstage','dj-space-station','dj-country-barn'];
  assert.deepEqual(await desktop.locator('#sceneList .scene-category[data-category="DJ Party Studios"] button[data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene)),djSceneIds);
  for(const id of [...fiveSceneIds,...djSceneIds]){
    await chooseScene(desktop,id);
    await desktop.waitForFunction(()=>window.RTRNSeatCount()===5);
    await desktop.locator('#rtrnSeatQuick').selectOption('5');
    await desktop.waitForFunction(id=>{const img=document.getElementById('stageBackgroundImage');return img.complete&&img.naturalWidth>0&&img.src.endsWith('/'+id+'.jpg')},id);
    for(const seat of roundSeatIds)assert(await desktop.locator('#'+seat).isVisible(),id+' shows '+seat);
    const bounds=(await Promise.all(roundSeatIds.map(seat=>desktop.locator('#'+seat).boundingBox()))).sort((a,b)=>a.x-b.x);
    for(let i=1;i<bounds.length;i++)assert(bounds[i-1].x+bounds[i-1].width<=bounds[i].x+1,id+' seats do not overlap');
    await desktop.locator('#rtrnSeatQuick').selectOption('3');
    for(let i=0;i<roundSeatIds.length;i++)assert.equal(await desktop.locator('#'+roundSeatIds[i]).isVisible(),i<3,id+' allows three people');
    await desktop.locator('#rtrnSeatQuick').selectOption('5');
  }
  await chooseScene(desktop,'original-podcast');
  // Shared artwork must not share a creator's picture choices between scene IDs.
  const frameContext=await browser.newContext({viewport:{width:1100,height:800}});
  try{
    const fp=await frameContext.newPage();await fp.goto(url);
    const selectFrameScene=async id=>{
      await fp.evaluate(id=>pickScene(id),id);
      await fp.waitForFunction(id=>JSON.parse(localStorage.getItem('rtrn-v1')).scene===id,id);
      await fp.waitForFunction(()=>{const image=document.getElementById('stageBackgroundImage');return image.complete&&image.naturalWidth>0});
    };
    const photoInput=fp.locator('#wallFrameList [data-frame-id="news-small"] input[type=file]');
    const photoPNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR2sAAAAASUVORK5CYII=','base64');
    const frameImage=fp.locator('#framePortraits [data-frame-id="news-small"] img');
    const assign=async (scene,name)=>{
      await selectFrameScene(scene);
      await photoInput.setInputFiles({name,mimeType:'image/png',buffer:photoPNG});
      await fp.waitForFunction(scene=>{const item=JSON.parse(localStorage.getItem('rtrn-wall-pictures-v3')||'{}')[scene+'::news-small'];const img=document.querySelector('#framePortraits [data-frame-id="news-small"] img');return item?.libraryId&&img?.complete&&img.naturalWidth>0},scene);
      return await fp.evaluate(scene=>JSON.parse(localStorage.getItem('rtrn-wall-pictures-v3'))[scene+'::news-small'].libraryId,scene);
    };
    const newsId=await assign('news','News photo.png');
    const grandmaId=await assign('window-grandma','Grandma photo.png');
    assert.notEqual(newsId,grandmaId);
    await selectFrameScene('news');
    await fp.waitForFunction(()=>document.querySelector('#framePortraits [data-frame-id="news-small"]')?.dataset.frameKey==='news::news-small');
    await fp.locator('#rtrnBroadcastTab').click();
    await fp.locator('#rtrnRecordingFold > summary').click();
    await fp.locator('#rtrnSilentRecording').setChecked(true);
    await fp.locator('#rtrnRecordQuick').click();
    await fp.waitForFunction(()=>!document.getElementById('rtrnStopRecordQuick').disabled,null,{timeout:15000});
    await fp.locator('#rtrnQuickSceneSwitch > summary').click();
    await fp.locator('#rtrnQuickSceneSelect').selectOption('window-grandma');
    await fp.waitForFunction(()=>document.querySelector('#framePortraits [data-frame-id="news-small"]')?.dataset.frameKey==='window-grandma::news-small');
    await fp.waitForFunction(()=>{const img=document.querySelector('#framePortraits [data-frame-id="news-small"] img');return img?.complete&&img.naturalWidth>0});
    await fp.locator('#rtrnQuickScenePrevious').click();
    await fp.waitForFunction(()=>document.querySelector('#framePortraits [data-frame-id="news-small"]')?.dataset.frameKey==='news::news-small');
    assert(await fp.locator('#rtrnStopRecordQuick').isEnabled(),'Recording continues while switching prepared scenes');
    await fp.locator('#rtrnStopRecordQuick').click();
    await fp.waitForFunction(()=>document.getElementById('rtrnSaveFeedback').textContent.includes('Show saved in this browser'),null,{timeout:20000});
    await fp.reload();
    await fp.waitForFunction(()=>{const box=document.querySelector('#framePortraits [data-frame-id="news-small"]');return box?.dataset.frameKey==='news::news-small'&&box.querySelector('img')?.naturalWidth>0});
    await selectFrameScene('window-grandma');
    await fp.waitForFunction(()=>document.querySelector('#framePortraits [data-frame-id="news-small"]')?.dataset.frameKey==='window-grandma::news-small');
    const saved=await fp.evaluate(()=>JSON.parse(localStorage.getItem('rtrn-wall-pictures-v3')));
    assert.equal(saved['news::news-small'].libraryId,newsId);
    assert.equal(saved['window-grandma::news-small'].libraryId,grandmaId);
    // Restore one slot; the other must stay independent.
    await fp.locator('#rtrnPhotoTab').click();
    await fp.locator('#wallFrameList [data-frame-id="news-small"] .photo-remove').click();
    await fp.waitForFunction(()=>!document.querySelector('#framePortraits [data-frame-id="news-small"] img'));
    await selectFrameScene('news');
    await fp.waitForFunction(()=>document.querySelector('#framePortraits [data-frame-id="news-small"] img')?.naturalWidth>0);
    console.log('Independent frame photos, scene changes during recording, reload and restore passed.');
    // The creator can also opt in to a single collection for the entire show.
    await fp.locator('#rtrnPhotoTab').click();
    await fp.locator('#rtrnCarryPhotos').setChecked(true);
    await fp.waitForFunction(()=>document.querySelector('#framePortraits [data-frame-id="news-small"]')?.dataset.frameKey==='carry::slot-1');
    const sharedId=await fp.evaluate(()=>JSON.parse(localStorage.getItem('rtrn-wall-pictures-v3'))['carry::slot-1'].libraryId);
    assert.equal(sharedId,newsId,'Shared mode starts with the current scene photos');
    const sharedSrc=await frameImage.getAttribute('src');
    await fp.locator('#rtrnRecordQuick').click();
    await fp.waitForFunction(()=>!document.getElementById('rtrnStopRecordQuick').disabled,null,{timeout:15000});
    await selectFrameScene('window-grandma');
    await fp.waitForFunction(src=>{const im=document.querySelector('#framePortraits [data-frame-id="news-small"] img');return im?.getAttribute('src')===src&&im.naturalWidth>0},sharedSrc);
    await selectFrameScene('comedy');
    await fp.waitForFunction(src=>{const im=document.querySelector('#tablePortraits [data-frame-id="carry-photo-1"] img');return im?.getAttribute('src')===src&&im.naturalWidth>0},sharedSrc);
    assert(await fp.locator('#rtrnStopRecordQuick').isEnabled(),'The photo strip stays visible without stopping the recording');
    await fp.locator('#rtrnStopRecordQuick').click();
    await fp.waitForFunction(()=>document.getElementById('rtrnSaveFeedback').textContent.includes('Show saved in this browser'),null,{timeout:20000});
    await selectFrameScene('window-grandma');
    await photoInput.setInputFiles({name:'Replacement shared photo.png',mimeType:'image/png',buffer:photoPNG});
    await fp.waitForFunction(old=>JSON.parse(localStorage.getItem('rtrn-wall-pictures-v3'))['carry::slot-1'].libraryId!==old,sharedId);
    const replacement=await fp.evaluate(()=>JSON.parse(localStorage.getItem('rtrn-wall-pictures-v3'))['carry::slot-1'].libraryId);
    await selectFrameScene('news');
    await fp.waitForFunction(()=>{const node=document.querySelector('#framePortraits [data-frame-id="news-small"]');return node?.dataset.frameKey==='carry::slot-1'&&node.querySelector('img')?.naturalWidth>0});
    await fp.reload();
    await fp.waitForFunction(()=>document.querySelector('#framePortraits [data-frame-id="news-small"]')?.dataset.frameKey==='carry::slot-1');
    assert.equal(await fp.evaluate(()=>JSON.parse(localStorage.getItem('rtrn-wall-pictures-v3'))['carry::slot-1'].libraryId),replacement);
    await fp.locator('#rtrnPhotoTab').click();
    await fp.locator('#rtrnCarryPhotos').setChecked(false);
    await fp.waitForFunction(()=>document.querySelector('#framePortraits [data-frame-id="news-small"]')?.dataset.frameKey==='news::news-small');
    assert.equal(await fp.evaluate(()=>JSON.parse(localStorage.getItem('rtrn-wall-pictures-v3'))['news::news-small'].libraryId),newsId);
    console.log('Shared photos follow scene switches and recording, including frameless scenes, replacement and reload.');

  }finally{await frameContext.close();}

  for(const id of ['podcast','guest','music','comedy']){
    await chooseScene(desktop,id);
    await desktop.waitForFunction(id=>{const image=document.getElementById('stageBackgroundImage');return document.querySelector('#sceneList button[data-scene="'+id+'"]').classList.contains('active')&&image?.complete&&image.naturalWidth>0},id);
    assert(await desktop.locator('#rtrnRecordQuick').isVisible());
  }
  assert.equal(await desktop.locator('.topbar a').getAttribute('href'),'https://rtrn-show-workspace.larrina.chatgpt.site');
  const outputOpened=desktop.waitForEvent('popup');
  await desktop.locator('#popBtn').click();
  const output=await outputOpened;
  await output.waitForLoadState('domcontentloaded');
  await output.waitForFunction(()=>document.querySelector('#sceneFoldCurrent')?.textContent==='Meanwhile, Outside…');
  await chooseScene(desktop,'news');
  await output.waitForFunction(()=>document.querySelector('#sceneFoldCurrent')?.textContent==='Recognition News Desk');
  await output.close();
  await chooseScene(desktop,'window-weather');
  await desktop.locator('#rtrnBroadcastTab').click();
  const broadcastControls=desktop.locator('#rtrnBroadcastArea .controls');
  assert.equal(await broadcastControls.evaluate(el=>getComputedStyle(el).columnCount),'2','Desktop broadcast uses compact independent columns');
  assert.equal(await broadcastControls.evaluate(el=>getComputedStyle(el).display),'block','Broadcast cards no longer stretch in grid rows');
  const selfGuide=desktop.locator('#rtrnSelfInterviewHelp');
  assert.equal(await selfGuide.evaluate(el=>el.open),false);
  await desktop.locator('#rtrnHelpFold > summary').click();
  await selfGuide.locator('summary').click();
  assert.equal(await selfGuide.evaluate(el=>el.open),true);
  assert.match(await selfGuide.textContent(),/Stop & save video/);
  await selfGuide.locator('summary').click();
  assert.equal(await selfGuide.evaluate(el=>el.open),false);
  await desktop.locator('#rtrnHelpFold > summary').click();
  assert.equal(await broadcastControls.locator(':scope > details.rtrn-broadcast-fold').count(),4,'Four broadcast-only settings remain');
  assert.equal(await desktop.locator('#rtrnCameraControls #rtrnCameraFold, #rtrnCameraControls #rtrnSeatsFold').count(),2,'Both camera/guest settings moved under the preview');
  assert.equal(await broadcastControls.locator(':scope > details[open]').count(),0);
  assert(await desktop.locator('#rtrnSavedSelect').isHidden());
  await desktop.locator('#rtrnSavedShowsFold > summary').click();
  assert(await desktop.locator('#rtrnSavedSelect').isVisible(),'Saved Recordings opens independently');
  await desktop.locator('#rtrnSavedShowsFold > summary').click();
  assert(await desktop.locator('#rtrnVideoImport').isHidden());
  await desktop.locator('#rtrnVideoEditorFold > summary').click();
  assert(await desktop.locator('#rtrnVideoImport').isVisible(),'Video Editor opens independently');
  await desktop.locator('#rtrnVideoEditorFold > summary').click();
  const recordFold=desktop.locator('#rtrnRecordingFold');
  assert(await desktop.locator('#rtrnRecordingQuality').isHidden());
  await recordFold.locator(':scope > summary').click();
  assert(await desktop.locator('#rtrnRecordingQuality').isVisible(),'Advanced recording settings remain accessible');
  assert.equal(await recordFold.locator('#rtrnRecordQuick,#rtrnStopRecordQuick,#rtrnRecordStart,#rtrnRecordStop').count(),0,'There is no second recording pair in the settings');
  await recordFold.locator(':scope > summary').click();
  assert(await desktop.locator('#rtrnRecordingQuality').isHidden());
  assert(await desktop.locator('#rtrnRecordQuick').isVisible(),'Recording remains accessible below the preview');
  await desktop.locator('#rtrnSettingsFold > summary').click();
  await desktop.locator('#weatherView > summary').click();
  await desktop.locator('#rtrnSeatsFold > summary').click();
  assert.equal(await desktop.locator('#weatherView').evaluate(el=>el.open),true,'Weather and seats can stay open independently');

  const stageImage=desktop.locator('#stageBackgroundImage');
  await desktop.waitForFunction(()=>{const img=document.getElementById('stageBackgroundImage');return img?.complete&&img.naturalWidth>0&&getComputedStyle(img).visibility==='visible'});
  const before=await stageImage.getAttribute('src');
  assert(before,'Weather scene must have a source image');
  await desktop.locator('#weatherSelect').selectOption('rain');
  await desktop.waitForFunction(previous=>{const img=document.getElementById('stageBackgroundImage');return img?.getAttribute('src')!==previous&&img?.complete&&img.naturalWidth>0&&getComputedStyle(img).visibility==='visible'},before);
  assert.notEqual(await stageImage.getAttribute('src'),before);
  assert(await desktop.locator('#stageBackgroundError').isHidden(),'Weather scene image must load without error');
  for(const id of ['window-washers','window-grandma','window-robber','window-sunset','window-rain','window-snow','sunset-tribute','window-grandma-robber','window-cart-skateboard','window-weather']){
    await chooseScene(desktop,id);
    await desktop.waitForFunction(()=>{const img=document.getElementById('stageBackgroundImage');return img?.complete&&img.naturalWidth>0});
    assert(await desktop.locator('#stageBackgroundError').isHidden(),'Scene art failed: '+id);
    assert((await desktop.locator('#photoFrameTarget option').count())>=4,'Wall and table photo frames missing: '+id);
    await desktop.locator('#rtrnSecondBox').waitFor({state:'visible'});
    assert(await desktop.locator('#cameraBox').isVisible(),'Host seat missing: '+id);
    const host=await desktop.locator('#cameraBox').boundingBox(),guest=await desktop.locator('#rtrnSecondBox').boundingBox();
    assert(host.x+host.width<guest.x,'Host and guest overlap: '+id);
    await desktop.locator('#rtrnSeatQuick').selectOption('1');
    assert(!(await desktop.locator('#rtrnSecondBox').isVisible()),'Solo must hide guest: '+id);
    await chooseAllSeats(desktop);
    assert(await desktop.locator('#rtrnSecondBox').isVisible(),'Duo must restore guest: '+id);
  }
  await desktop.locator('#weatherSelect').selectOption('snow');
  assert(await desktop.locator('#rtrnSecondBox').isVisible(),'Snow keeps guest seat');
  await desktop.locator('#weatherSelect').selectOption('rain');
  assert(await desktop.locator('#rtrnSecondBox').isVisible(),'Rain keeps guest seat');
  const carScenes=desktop.locator('#sceneList .scene-category[data-category="Car Scenes"]');
  assert.equal(await carScenes.count(),1,'Car Scenes should be a separate section');
  assert.deepEqual(await carScenes.locator('button[data-scene]').evaluateAll(nodes=>nodes.map(node=>node.dataset.scene).sort()),
    ['bark-speedway','clown-car-fire-ring','helicopter-lake-tour','hot-dog-limo','limo-after-dark','offroad-ridge-jump','rubber-duck-car-wash','sidecar-sunday','submarine-reef-dive','super-beetle-parade','turn-four-speedway','white-horses-buggy'],'All twelve ride scenes belong together');
  for(const id of ['bark-speedway','clown-car-fire-ring','helicopter-lake-tour','hot-dog-limo','limo-after-dark','offroad-ridge-jump','rubber-duck-car-wash','sidecar-sunday','submarine-reef-dive','super-beetle-parade','turn-four-speedway','white-horses-buggy']){
    assert.equal(await desktop.locator('#sceneList [data-scene="'+id+'"]').count(),1,'Scene should appear only once: '+id);
  }
  await desktop.locator('#sceneList .scene-category[data-category="Outdoor Studios"] > summary').click();
  const beachThumb=desktop.locator('#sceneList button[data-scene="beach"] img');
  await beachThumb.scrollIntoViewIfNeeded();
  await desktop.waitForFunction(()=>{const img=document.querySelector('#sceneList button[data-scene="beach"] img');return img?.complete&&img.naturalWidth>=1200&&img.naturalHeight>=650});
  assert((await beachThumb.getAttribute('src')).endsWith(beachAssetName));
  const mountainThumb=desktop.locator('#sceneList button[data-scene="mountain"] img');
  await mountainThumb.scrollIntoViewIfNeeded();
  await desktop.waitForFunction(()=>{const img=document.querySelector('#sceneList button[data-scene="mountain"] img');return img?.complete&&img.naturalWidth>=1200&&img.naturalHeight>=650});
  assert((await mountainThumb.getAttribute('src')).endsWith(mountainAssetName));
  const porchThumb=desktop.locator('#sceneList button[data-scene="porch"] img');
  await porchThumb.scrollIntoViewIfNeeded();
  await desktop.waitForFunction(()=>{const img=document.querySelector('#sceneList button[data-scene="porch"] img');return img?.complete&&img.naturalWidth>=1200&&img.naturalHeight>=650});
  assert((await porchThumb.getAttribute('src')).endsWith(porchAssetName));
  await desktop.locator('#sceneList button[data-scene="gazebo"] img').scrollIntoViewIfNeeded();
  await desktop.waitForFunction(()=>{const img=document.querySelector('#sceneList button[data-scene="gazebo"] img');return img?.complete&&img.naturalWidth>=1200&&img.naturalHeight>=650});
  await desktop.locator('#sceneList button[data-scene="gazebo-branded"] img').scrollIntoViewIfNeeded();
  await desktop.waitForFunction(()=>{const img=document.querySelector('#sceneList button[data-scene="gazebo-branded"] img');return img?.complete&&img.naturalWidth>=1200&&img.naturalHeight>=650});
  for(const id of ['gazebo','gazebo-branded']){
  await chooseScene(desktop,id);
  await desktop.locator('#rtrnSeatPlaceholder3').waitFor({state:'visible'});
  assert(await desktop.locator('#cameraBox').isVisible());
  assert(await desktop.locator('#rtrnSecondBox').isVisible());
  assert(await desktop.locator('#rtrnSeatPlaceholder4').isHidden());
  assert(await desktop.locator('#rtrnSeatPlaceholder5').isHidden());
  await desktop.locator('#rtrnSeatQuick').selectOption('1');
  assert(await desktop.locator('#rtrnSeatPlaceholder3').isHidden());
  await chooseAllSeats(desktop);
  assert(await desktop.locator('#rtrnSeatPlaceholder3').isVisible());
  }
  for(const [id,count,frames] of [['purple-haze',2,2],['midnight',4,3],['stars',4,4]]){
    await chooseScene(desktop,id);
    await desktop.waitForFunction(id=>{const img=document.querySelector('#sceneList button[data-scene="'+id+'"] img');return img?.complete&&img.naturalWidth>=1200&&img.naturalHeight>=650},id);
    const seatIds=['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4','rtrnSeatPlaceholder5'];
    await desktop.waitForFunction(({seatIds,count})=>seatIds.filter(id=>{const el=document.getElementById(id);return !el.hidden&&getComputedStyle(el).display!=='none'}).length===count,{seatIds,count});
    await desktop.waitForFunction(n=>document.querySelectorAll('#tablePortraits .table-photo').length===n,frames);
    const boxes=await Promise.all(seatIds.slice(0,count).map(id=>desktop.locator('#'+id).boundingBox()));
    for(let i=1;i<boxes.length;i++)assert(boxes[i-1].x+boxes[i-1].width<boxes[i].x,'Overlapping seats: '+id);
    await desktop.locator('#rtrnSeatQuick').selectOption('1');
    for(const seat of seatIds.slice(1))assert(await desktop.locator('#'+seat).isHidden(),'Solo must hide '+seat);
    await chooseAllSeats(desktop);
    await desktop.waitForFunction(({seatIds,count})=>seatIds.filter(id=>{const el=document.getElementById(id);return !el.hidden&&getComputedStyle(el).display!=='none'}).length===count,{seatIds,count});
  }
  for(const id of ['beach','mountain','creek','porch']){
    await chooseScene(desktop,id);
    await chooseAllSeats(desktop);
    assert(await desktop.locator('#rtrnSecondBox').isVisible());
    await desktop.locator('#rtrnSeatQuick').selectOption('1');
    assert(!(await desktop.locator('#rtrnSecondBox').isVisible()));
  }
  for(const [id,count] of [['cozy-1',1],['cozy-2',2],['cozy-3',3],['cozy-4',4],['beach',2],['mountain',2],['porch',2],['gazebo',3],['gazebo-branded',3],['original-podcast',1],['original-live',1],['news',2]]){
    await chooseScene(desktop,id);
    await desktop.waitForFunction(()=>document.querySelectorAll('#tablePortraits .table-photo').length===2);
    if(count){await desktop.waitForFunction(n=>['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4'].filter(id=>{const e=document.getElementById(id);return !e.hidden&&getComputedStyle(e).display!=='none'}).length===n,count);}
  }
  for(const [scene,left,right] of [['cozy-1',8.5,88.5],['cozy-2',2,94.5]]){
    await chooseScene(desktop,scene);
    await desktop.waitForFunction(()=>document.querySelectorAll('#tablePortraits .table-photo').length===2);
    const frames=await desktop.locator('#tablePortraits .table-photo').evaluateAll(nodes=>nodes.map(n=>({left:parseFloat(n.style.left),border:getComputedStyle(n,'::after').borderTopStyle})));
    assert.deepEqual(frames.map(f=>f.left),[left,right],'Photos should sit on the outer tables');
    assert(frames.every(f=>f.border==='ridge'),'Both end-table photos should have raised gold borders');
  }
  await chooseScene(desktop,'cozy-3');
  assert(await desktop.locator('#rtrnSeatPlaceholder3').isVisible(),'Three-seat sofa must show its middle guest');
  assert(await desktop.locator('#rtrnSeatPlaceholder4').isHidden(),'Three-seat sofa must not show a fourth guest');
  assert(await desktop.locator('#stage').evaluate(el=>el.classList.contains('rtrn-portrait-seats')),'Cozy 3 portrait frames must be enabled');
  await desktop.locator('#rtrnSeatQuick').selectOption('1');
  assert(await desktop.locator('#rtrnSeatPlaceholder3').isHidden(),'Solo must hide the middle guest');
  await chooseAllSeats(desktop);
  assert(await desktop.locator('#rtrnSeatPlaceholder3').isVisible(),'Guest mode must restore the middle guest');
  await chooseScene(desktop,'cozy-4');
  assert(await desktop.locator('#stage').evaluate(el=>el.classList.contains('rtrn-portrait-seats')),'Cozy 4 portrait frames must be enabled');
  // Check actual stage-relative positions, not viewport pixels.
  for(const [scene,count,width] of [['cozy-3',3,15.5],['cozy-4',4,16]]){
    await chooseScene(desktop,scene);
    await desktop.waitForFunction(({count,width})=>['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4'].slice(0,count).every(id=>{const e=document.getElementById(id);return !e.hidden&&parseFloat(e.style.width)===width;}),{count,width});
    const frames=await desktop.locator('#tablePortraits .table-photo').evaluateAll(nodes=>nodes.map(n=>({left:parseFloat(n.style.left),right:parseFloat(n.style.left)+parseFloat(n.style.width),border:getComputedStyle(n,'::after').borderTopStyle})));
    assert.equal(frames.length,2);assert(frames[0].right<10&&frames[1].left>90,'Small photos belong on outer end tables');assert(frames.every(f=>f.border==='ridge'),'Small photos need visible gold frame molding');
  }
  const savedPlacementContext=await browser.newContext();
  await savedPlacementContext.addInitScript(()=>{
    localStorage.setItem('rtrn-cozy-furniture-fit-v1','1');
    localStorage.setItem('rtrn-cozy-final-fit-v1','1');
    localStorage.setItem('rtrn-cozy-seats-v6',JSON.stringify({'cozy-3':{oneX:13.5,oneY:43,oneSize:21,twoX:65.5,twoY:46,twoSize:21,seat3:{x:39.5,y:43,size:21}}}));
  });
  const savedPlacementPage=await savedPlacementContext.newPage();
  await savedPlacementPage.goto(url);
  await savedPlacementPage.locator('#sceneFold > summary').click();
  await chooseScene(savedPlacementPage,'cozy-3');
  const restored=await savedPlacementPage.evaluate(()=>({
    hostX:parseFloat(document.getElementById('cameraBox').style.left),
    guestY:parseFloat(document.getElementById('rtrnSecondBox').style.top),
    middle:window.RTRNExtraSeatPosition(3),
    saved:JSON.parse(localStorage.getItem('rtrn-cozy-seats-v6'))['cozy-3']
  }));
  assert.equal(restored.hostX,16.25,'Old default host position should move onto the sofa');
  assert.equal(restored.guestY,46,'A manually moved guest should keep its saved height');
  assert.deepEqual(restored.middle,{x:42.25,y:48,size:15.5},'Old default middle seat should use the new sofa position');
  assert.equal(restored.saved.twoY,46,'The migration must retain custom guest placement');
  await savedPlacementContext.close();

  await desktop.locator('#rtrnSeatQuick').selectOption('1');
  assert(!(await desktop.locator('#rtrnSecondBox').isVisible()));
  assert(!(await desktop.locator('#rtrnSeatPlaceholder3').isVisible()));
  await chooseAllSeats(desktop);
  assert(await desktop.locator('#rtrnSeatPlaceholder4').isVisible());
  for(const n of [3,4]){
    assert.equal(await desktop.locator('#rtrnSeatPlaceholder'+n+' video').count(),1,'Every seat has a video element');
    assert.match(await desktop.locator('#rtrnSeatPlaceholder'+n).innerText(),/GUEST.*VIDEO/);
  }
  await desktop.context().grantPermissions(['camera']);
  await desktop.locator('#rtrnBroadcastTab').click();
  for(const n of [3,4]){
    await desktop.locator('#rtrnSeatRefresh'+n).click();
    await desktop.waitForFunction(n=>document.getElementById('rtrnSeatCamera'+n).options.length>1,n);
    await desktop.locator('#rtrnSeatCamera'+n).selectOption({index:1});
    await desktop.locator('#rtrnSeatStart'+n).click();
    await desktop.waitForFunction(n=>{const v=document.getElementById('rtrnSeatVideo'+n);return !v.hidden&&v.readyState>=2},n,{timeout:15000});
    await desktop.locator('#rtrnSeatStop'+n).click();
    assert(await desktop.locator('#rtrnSeatVideo'+n).isHidden());
  }
  await desktop.locator('#rtrnSeatQuick').selectOption('1');
  assert(await desktop.locator('#rtrnSeatPlaceholder3').isHidden());
  assert(await desktop.locator('#rtrnSeatPlaceholder4').isHidden());
  await chooseAllSeats(desktop);
  assert(await desktop.locator('#rtrnSeatPlaceholder3').isVisible());
  assert(await desktop.locator('#rtrnSeatPlaceholder4').isVisible());
  await desktop.locator('#rtrnPhotoTab').click();
  const upload=desktop.getByLabel('Upload Left desk / table photo',{exact:true});
  await upload.setInputFiles({name:'test.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR2sAAAAASUVORK5CYII=','base64')});
  await desktop.waitForFunction(()=>{const img=document.querySelector('#tablePortraits [data-frame-id="cozy4-table-left"] img');return img?.complete&&img.naturalWidth>0});
  await desktop.reload();
  await desktop.waitForFunction(()=>{const img=document.querySelector('#tablePortraits [data-frame-id="cozy4-table-left"] img');return img?.complete&&img.naturalWidth>0});
  await desktop.locator('#sceneFold > summary').click();
  await desktop.locator('#newSceneFiles').setInputFiles({name:'six-seat-test.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR2sAAAAASUVORK5CYII=','base64')});
  await desktop.locator('#addCustomScenes').click();
  const custom=desktop.locator('#sceneList button[data-scene^="custom-scene-"]').first();
  await chooseScene(desktop,await custom.getAttribute('data-scene'));
  await desktop.locator('#rtrnBroadcastTab').click();
  await desktop.locator('#rtrnSeatsFold > summary').click();
  const seatIds=['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4','rtrnSeatPlaceholder5','rtrnSeatPlaceholder6'];
  for(const n of [1,2,3,4,5,6]){
    await desktop.locator('#rtrnCustomSeatCount').selectOption(String(n));
    await desktop.waitForFunction(({seatIds,n})=>seatIds.filter(id=>{const el=document.getElementById(id);return !el.hidden&&getComputedStyle(el).display!=='none'}).length===n,{seatIds,n});
  }
  // The uploaded-scene placement editor moves the actual video seats.
  await desktop.locator('#rtrnPlaceSeatBoxes').click();
  await desktop.locator('#rtrnPlacementDialog').waitFor({state:'visible'});
  assert.equal(await desktop.locator('#rtrnPlacementBoxes [data-placement-seat]').count(),6);
  await desktop.locator('#rtrnPlacementSeat').selectOption('6');
  for(const [id,value] of [['rtrnPlacementWidth','20'],['rtrnPlacementHeight','25']]){
    await desktop.locator('#'+id).evaluate((input,v)=>{input.value=v;input.dispatchEvent(new Event('input',{bubbles:true}))},value);
  }
  const preview=await desktop.locator('#rtrnPlacementPreview').boundingBox();
  await desktop.locator('#rtrnPlacementPreview').click({position:{x:preview.width*.65,y:preview.height*.5}});
  const customPlacement=await desktop.evaluate(()=>{
    const scene=JSON.parse(localStorage.getItem('rtrn-v1')).scene;
    const seat=JSON.parse(localStorage.getItem('rtrn-cozy-seats-v6'))[scene].seat6;
    const box=document.getElementById('rtrnSeatPlaceholder6').style;
    return {scene,seat,stage:{x:parseFloat(box.left),y:parseFloat(box.top),size:parseFloat(box.width),height:parseFloat(box.height)}};
  });
  assert(Math.abs(customPlacement.seat.x-55)<1&&Math.abs(customPlacement.seat.y-37.5)<1,'Click centers selected guest box on the chosen point');
  assert.equal(customPlacement.seat.size,20);assert.equal(customPlacement.seat.height,25);
  // CSS serialization rounds percentages to a few decimal places; require a visual match within 0.01%.
  for(const key of ['x','y','size','height'])assert(Math.abs(customPlacement.stage[key]-customPlacement.seat[key])<.01,'The actual guest video matches saved placement: '+key);
  await desktop.locator('#rtrnPlacementCount').selectOption('4');
  await desktop.locator('#rtrnPlacementCount').selectOption('6');
  await desktop.locator('#rtrnPlacementDone').click();
  assert.equal(await desktop.locator('#rtrnSeatPlaceholder6').evaluate(el=>parseFloat(el.style.height)),25,'Changing the seat count preserves existing positions');
  await desktop.locator('#rtrnSeatRefresh6').click();
  await desktop.waitForFunction(()=>document.getElementById('rtrnSeatCamera6').options.length>1);
  await desktop.locator('#rtrnSeatCamera6').selectOption({index:1});
  await desktop.locator('#rtrnSeatStart6').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSeatVideo6');return !v.hidden&&v.readyState>=2},{},{timeout:15000});
  await desktop.locator('#rtrnSeatQuick').selectOption('1');
  assert(await desktop.locator('#rtrnSeatPlaceholder6').isHidden());
  assert(await desktop.locator('#rtrnSeatVideo6').evaluate(v=>!v.srcObject));
  await chooseAllSeats(desktop);
  assert(await desktop.locator('#rtrnSeatPlaceholder6').isVisible());
  await desktop.reload();
  await desktop.waitForFunction(()=>document.getElementById('rtrnCustomSeatCount').value==='6'&&!document.getElementById('rtrnSeatPlaceholder6').hidden);
  const reloadedPlacement=await desktop.locator('#rtrnSeatPlaceholder6').evaluate(el=>({x:parseFloat(el.style.left),y:parseFloat(el.style.top),size:parseFloat(el.style.width),height:parseFloat(el.style.height)}));
  for(const key of ['x','y','size','height'])assert(Math.abs(reloadedPlacement[key]-customPlacement.stage[key])<.01,'Visual placement survives reload: '+key);
  console.log('Custom scene seating from one to six, sixth camera, solo and saved count passed.');
  // Generate a local talking-guest fixture with both video and audio.
  const guestBytes=Buffer.from(await desktop.evaluate(async()=>{
    const c=document.createElement('canvas');c.width=160;c.height=90;const ctx=c.getContext('2d');
    const ac=new AudioContext();await ac.resume();const dest=ac.createMediaStreamDestination(),tone=ac.createOscillator(),gain=ac.createGain();gain.gain.value=.04;tone.connect(gain);gain.connect(dest);tone.start();
    const video=c.captureStream(12),stream=new MediaStream([...video.getVideoTracks(),...dest.stream.getAudioTracks()]);
    const rec=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8,opus'}),chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};const done=new Promise(r=>rec.onstop=r);rec.start();
    for(let i=0;i<24;i++){ctx.fillStyle=i%2?'purple':'green';ctx.fillRect(0,0,160,90);await new Promise(r=>setTimeout(r,85))}
    rec.stop();await done;tone.stop();stream.getTracks().forEach(t=>t.stop());await ac.close();
    return Array.from(new Uint8Array(await new Blob(chunks,{type:rec.mimeType}).arrayBuffer()));
  }));
  const guestFile=name=>({name,mimeType:'video/webm',buffer:guestBytes});
  await desktop.locator('#rtrnInterviewFold > summary').click();
  const interviewHelp=desktop.locator('#rtrnInterviewHelp');
  assert.equal(await interviewHelp.evaluate(el=>el.open),false,'Interview directions start closed');
  await interviewHelp.locator('summary').click();
  assert.equal(await interviewHelp.evaluate(el=>el.open),true);
  assert.match(await interviewHelp.textContent(),/End rehearsal/);
  assert.match(await interviewHelp.textContent(),/Export selected saved interview/);
  await interviewHelp.locator('summary').click();
  assert.equal(await interviewHelp.evaluate(el=>el.open),false);
  await desktop.locator('#rtrnInterviewSeat').selectOption('2');
  await desktop.locator('#rtrnInterviewMode').selectOption('script');
  await desktop.locator('#rtrnInterviewUpload').setInputFiles([guestFile('01-intro.webm'),guestFile('02-joke.webm')]);
  const question=desktop.locator('#rtrnInterviewQuestion');
  await question.fill('Tell us about yourself.');
  const rundown=desktop.locator('#rtrnInterviewRundown');
  const rundownList=desktop.locator('#rtrnInterviewRundownList');
  assert.equal(await rundown.evaluate(el=>el.open),false,'Private rundown starts closed');
  await rundown.locator('summary').click();
  assert.deepEqual(await rundownList.locator('li').allTextContents(),['Current · 01-intro.webm — Tell us about yourself.','02-joke.webm — (No question notes yet)']);
  await desktop.locator('#rtrnInterviewNext').click();
  await question.fill('What is your favorite joke?');
  assert.equal(await rundownList.locator('[aria-current="step"]').textContent(),'Current · 02-joke.webm — What is your favorite joke?');
  const upcoming=desktop.locator('#rtrnInterviewNextQuestion');
  assert.equal(await upcoming.textContent(),'No more answers after this clip.');
  await desktop.locator('#rtrnInterviewUp').click();
  assert.deepEqual(await rundownList.locator('li').allTextContents(),['Current · 02-joke.webm — What is your favorite joke?','01-intro.webm — Tell us about yourself.']);
  assert.equal(await upcoming.textContent(),'Next question: Tell us about yourself.');
  assert.equal(await question.inputValue(),'What is your favorite joke?');
  await desktop.locator('#rtrnInterviewDown').click();
  assert.equal(await question.inputValue(),'What is your favorite joke?');
  await desktop.locator('#rtrnInterviewPrev').click();
  assert.equal(await question.inputValue(),'Tell us about yourself.');
  assert.equal(await upcoming.textContent(),'Next question: What is your favorite joke?');
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return v.src&&v.paused&&v.readyState>=2});
  await desktop.locator('#rtrnInterviewIdle').setInputFiles(guestFile('listening.webm'));
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return v.loop&&v.muted&&!v.paused});
  await desktop.locator('#rtrnInterviewPlay').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return !v.loop&&!v.muted&&!v.paused&&v.currentTime>0});
  await desktop.locator('#rtrnInterviewPause').click();
  assert(await desktop.locator('#rtrnSecondVideo').evaluate(v=>v.paused),'Answer pauses');
  await desktop.locator('#rtrnInterviewPlay').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return v.loop&&v.muted&&!v.paused},{},{timeout:12000});
  assert.equal(await desktop.locator('#rtrnInterviewQueue').inputValue(),'0','No automatic advance after an answer');
  await desktop.locator('#rtrnInterviewNext').click();
  assert.equal(await desktop.locator('#rtrnInterviewQueue').inputValue(),'1');
  await desktop.locator('#rtrnInterviewPlay').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return !v.loop&&!v.muted&&!v.paused});
  await desktop.locator('#rtrnInterviewStop').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return v.loop&&v.muted&&!v.paused});
  await desktop.locator('#rtrnInterviewSeat').selectOption('6');
  await desktop.locator('#rtrnInterviewMode').selectOption('video');
  assert.equal(await rundown.isVisible(),false,'Rundown hidden for nonscripted guests');
  assert.equal(await rundownList.locator('li').count(),0);
  assert(await question.isHidden());
  assert(await upcoming.isHidden());
  await desktop.locator('#rtrnInterviewUpload').setInputFiles(guestFile('guest-six.webm'));
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSeatVideo6');return v.src&&v.paused&&!v.hidden&&v.readyState>=2});
  await desktop.locator('#rtrnInterviewPlay').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSeatVideo6');return !v.muted&&!v.paused});
  await desktop.locator('#rtrnInterviewProjectName').fill('Comedy interview');
  await desktop.locator('#rtrnInterviewSave').click();
  await desktop.waitForFunction(()=>document.getElementById('rtrnInterviewProjectStatus').textContent==='Saved interview: Comedy interview');
  assert.equal(await desktop.locator('#rtrnInterviewProjects').inputValue(),'Comedy interview');
  await desktop.locator('#rtrnSeatQuick').selectOption('1');
  await desktop.waitForFunction(()=>document.getElementById('rtrnInterviewFold').hidden&&document.getElementById('rtrnSeatVideo6').paused&&document.getElementById('rtrnSecondVideo').paused);
  await chooseAllSeats(desktop);
  await desktop.locator('#rtrnInterviewSeat').selectOption('2');
  await desktop.locator('#rtrnInterviewMode').selectOption('live');
  assert(await desktop.locator('#rtrnInterviewLive').isVisible(),'Live guest mode remains available');
  await desktop.locator('#rtrnInterviewFold > summary').click();
  console.log('Scripted guest answers, idle clips, extra guest playback and solo cleanup passed.');

  // Reload intentionally collapses the scene selector; open it as a user would.
  assert.equal(await desktop.locator('#sceneFold').evaluate(el=>el.open),false);
  await desktop.locator('#sceneFold > summary').click();
  assert.equal(await desktop.locator('#sceneList .scene-category[open]').count(),0,'Reload closes scene categories');
  assert.equal(await desktop.locator('#sceneList button[data-scene="news"]').locator('xpath=..').locator('.scene-favorite').getAttribute('aria-pressed'),'true','Favorite survives reload');
  await desktop.locator('#sceneList .scene-category[data-category="Cozy Studios"] > summary').click();
  await desktop.locator('#sceneFold [data-scene="cozy-1"]').waitFor({state:'visible'});
  for(const scene of ['cozy-1','cozy-2','original-podcast','original-live']){
    await chooseScene(desktop,scene);
    await desktop.waitForFunction(()=>document.querySelectorAll('#tablePortraits .table-photo').length===2&&document.getElementById('stage').classList.contains('rtrn-gold-table-frames'));
    const frames=await desktop.locator('#tablePortraits .table-photo').evaluateAll(nodes=>nodes.map(n=>({x:parseFloat(n.style.left),border:getComputedStyle(n,'::after').borderTopStyle})));
    assert(frames.every(f=>f.border==='ridge'),'Gold picture frame molding must be visible');
    assert(frames[0].x<30&&frames[1].x>75,'Frames belong on outer desk or side tables');
    if(scene.startsWith('original-'))await desktop.waitForFunction(()=>parseFloat(document.getElementById('cameraBox').style.width)===22);
  }
  console.log('Desktop workspace, scenic sets, tabletop photo and seat checks passed.');
  // A fresh page must restore the original video bytes, queue order and selected answer.
  await desktop.reload();
  await desktop.locator('#sceneFold > summary').click();
  await chooseScene(desktop,'cozy-2');
  await chooseAllSeats(desktop);
  await desktop.locator('#rtrnInterviewFold > summary').click();
  await desktop.locator('#rtrnInterviewProjects option[value="Comedy interview"]').waitFor({state:'attached'});
  await desktop.locator('#rtrnInterviewProjects').selectOption('Comedy interview');
  await desktop.locator('#rtrnInterviewLoad').click();
  await desktop.waitForFunction(()=>document.getElementById('rtrnInterviewProjectStatus').textContent.startsWith('Loaded interview:'));
  await desktop.locator('#rtrnInterviewSeat').selectOption('2');
  assert.equal(await desktop.locator('#rtrnInterviewMode').inputValue(),'script');
  assert.deepEqual(await desktop.locator('#rtrnInterviewQueue option').allTextContents(),['1 · 01-intro.webm','2 · 02-joke.webm']);
  assert.equal(await desktop.locator('#rtrnInterviewQueue').inputValue(),'1');
  assert.equal(await desktop.locator('#rtrnInterviewIdleName').textContent(),'listening.webm');
  assert.equal(await question.inputValue(),'What is your favorite joke?','Saved notes restore after reload');
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return v.loop&&v.muted&&!v.paused});
  await desktop.locator('#rtrnInterviewPlay').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return !v.loop&&!v.muted&&!v.paused});
  await desktop.locator('#rtrnInterviewStop').click();
  const backupDownload=desktop.waitForEvent('download');
  await desktop.locator('#rtrnInterviewExport').click();
  const backup=await backupDownload;
  assert.equal(backup.suggestedFilename(),'Comedy-interview.rtrninterview');
  const backupBytes=await readFile(await backup.path());
  assert(backupBytes.length>4);
  desktop.once('dialog',d=>d.accept());
  await desktop.locator('#rtrnInterviewDelete').click();
  await desktop.waitForFunction(()=>document.getElementById('rtrnInterviewProjectStatus').textContent==='Deleted saved interview: Comedy interview');
  assert.equal(await desktop.locator('#rtrnInterviewProjects option').count(),1);
  assert.equal(await desktop.locator('#rtrnInterviewQueue option').count(),2,'Deleting saved copy must preserve current queue');
  console.log('Saved interview reload, original clips, playback and deletion passed.');
  await desktop.locator('#rtrnInterviewBackupFile').setInputFiles({name:'broken.rtrninterview',mimeType:'application/octet-stream',buffer:Buffer.from('bad')});
  await desktop.waitForFunction(()=>document.getElementById('rtrnInterviewProjectStatus').textContent.includes('Invalid or unsupported'));
  assert.equal(await desktop.locator('#rtrnInterviewProjects option').count(),1);
  await desktop.locator('#rtrnInterviewBackupFile').setInputFiles({name:backup.suggestedFilename(),mimeType:'application/octet-stream',buffer:backupBytes});
  await desktop.waitForFunction(()=>document.getElementById('rtrnInterviewProjectStatus').textContent.startsWith('Imported interview: Comedy interview'));
  assert.equal(await desktop.locator('#rtrnInterviewProjects').inputValue(),'Comedy interview');
  assert.equal(await desktop.locator('#rtrnInterviewQueue option').count(),2);
  desktop.once('dialog',d=>d.accept());
  await desktop.locator('#rtrnInterviewLoad').click();
  await desktop.waitForFunction(()=>document.getElementById('rtrnInterviewProjectStatus').textContent.startsWith('Loaded interview:'));
  assert.deepEqual(await desktop.locator('#rtrnInterviewQueue option').allTextContents(),['1 · 01-intro.webm','2 · 02-joke.webm']);
  assert.equal(await desktop.locator('#rtrnInterviewQueue').inputValue(),'1');
  await desktop.locator('#rtrnInterviewPlay').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return !v.muted&&!v.paused&&v.readyState>=2});
  await desktop.locator('#rtrnInterviewStop').click();
  assert.equal(await question.inputValue(),'What is your favorite joke?','Notes restore from backup');
  console.log('Portable backup export, invalid backup rejection, import and playback passed.');
  // Rehearsal must cue the first answer, prevent recording, and reset after practice.
  const practice=desktop.locator('#rtrnInterviewPractice');
  assert.equal(await practice.evaluate(el=>el.open),false,'Practice panel starts collapsed');
  await practice.locator('summary').click();
  assert(await desktop.locator('#rtrnPracticePreview').isDisabled());
  await desktop.locator('#rtrnInterviewRehearse').click();
  assert(await desktop.locator('#rtrnPracticePreview').isEnabled());
  assert.match(await desktop.locator('#rtrnPracticeCue').textContent(),/Clip 1 of 2/);
  assert.equal(await desktop.locator('#rtrnInterviewQueue').inputValue(),'0');
  assert(await desktop.locator('#rtrnInterviewEndRehearsal').isEnabled());
  await desktop.locator('#rtrnRecordQuick').click();
  assert(await desktop.locator('#rtrnRecordQuick').isEnabled(),'Rehearsal must not start a recording');
  await desktop.locator('#rtrnInterviewNext').click();
  assert.match(await desktop.locator('#rtrnPracticeCue').textContent(),/Clip 2 of 2/);
  await desktop.locator('#rtrnPracticePreview').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return !v.muted&&!v.paused});
  await desktop.locator('#rtrnPracticeReplay').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return !v.muted&&!v.paused});
  await desktop.locator('#rtrnPracticeReset').click();
  assert.equal(await desktop.locator('#rtrnInterviewQueue').inputValue(),'0');
  assert(await desktop.locator('#rtrnInterviewEndRehearsal').isEnabled());
  assert.match(await desktop.locator('#rtrnPracticeCue').textContent(),/Clip 1 of 2/);
  await desktop.locator('#rtrnInterviewEndRehearsal').click();
  assert(await desktop.locator('#rtrnPracticePreview').isDisabled());
  assert(await desktop.locator('#rtrnPracticeReset').isDisabled());
  assert.equal(await desktop.locator('#rtrnInterviewQueue').inputValue(),'0');
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return v.loop&&v.muted&&!v.paused});
  assert(await desktop.locator('#rtrnInterviewEndRehearsal').isDisabled());
  assert(await desktop.locator('#rtrnRecordQuick').isEnabled());
  console.log('Interview rehearsal, recording guard and first-answer reset passed.');
  // Optional cue advances only after natural completion and never starts the next answer.
  assert.equal(await desktop.locator('#rtrnInterviewAutoCue').isChecked(),false);
  await desktop.locator('#rtrnInterviewPlay').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return v.loop&&v.muted&&!v.paused});
  assert.equal(await desktop.locator('#rtrnInterviewQueue').inputValue(),'0','Manual cue remains default');
  await desktop.locator('#rtrnInterviewAutoCue').check();
  await desktop.locator('#rtrnInterviewPlay').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return document.getElementById('rtrnInterviewQueue').value==='1'&&v.loop&&v.muted&&!v.paused});
  assert.equal(await desktop.locator('#rtrnInterviewCueProgress').textContent(),'Clip 2 of 2');
  assert.equal(await question.inputValue(),'What is your favorite joke?','Automatic cue updates the question');
  assert.equal(await upcoming.textContent(),'No more answers after this clip.');
  await desktop.locator('#rtrnInterviewPlay').click();
  await desktop.waitForFunction(()=>{const v=document.getElementById('rtrnSecondVideo');return v.loop&&v.muted&&!v.paused});
  assert.equal(await desktop.locator('#rtrnInterviewQueue').inputValue(),'1','Final answer must not wrap');
  console.log('Manual and automatic cue, muted listening and final answer behavior passed.');
  await desktop.locator('#rtrnInterviewRemove').click();
  assert.equal(await question.inputValue(),'Tell us about yourself.');
  await desktop.locator('#rtrnInterviewClear').click();
  assert(await question.isDisabled());
  assert(await upcoming.isHidden());
  assert.equal(await question.inputValue(),'');
  await desktop.locator('#rtrnInterviewUpload').setInputFiles(guestFile('new-answer.webm'));
  assert.equal(await question.inputValue(),'','New answer must not inherit removed notes');
  console.log('Private host notes, ordering, save/restore, cue and removal passed.');
  await desktop.locator('#rtrnControlMap > summary').click();
  const routes=[['setup','rtrnHeadlineFold'],['scenes','sceneFold'],['guests','rtrnSeatsFold'],['camera','rtrnAudioSetup'],['interview','rtrnInterviewFold'],['music','mediaLibraryFold'],['photos','wallFramesFold'],['recording','rtrnRecordingFold'],['editor','rtrnVideoEditorFold'],['saved','rtrnSavedShowsFold'],['help','rtrnHelpFold'],['settings','rtrnSettingsFold']];
  for(const [key,id] of routes){
    await desktop.locator('[data-control-section="'+key+'"]').click();
    assert(await desktop.locator('#'+id).isVisible(),'Control Room section not reachable: '+key);
    assert(await desktop.locator('#'+id).evaluate(el=>el.open),'Control Room section not opened: '+key);
  }
  console.log('All twelve Control Room routes opened their actual controls.');
  // Check the actual downloaded mix with no microphone, so a fake mic tone
  // cannot mask missing music or sound effects in the finished file.
  const mixPage=await desktopContext.newPage(),mixErrors=[];
  mixPage.on('pageerror',error=>mixErrors.push(error.message));
  await mixPage.goto(url);
  await mixPage.locator('#rtrnBroadcastTab').click();
  await mixPage.locator('#rtrnRecordingFold > summary').click();
  await mixPage.locator('#rtrnSilentRecording').check();
  await openSongs(mixPage);
  await playTrack(mixPage,'Exclusive A.wav').click();
  await mixPage.waitForFunction(()=>!document.getElementById('musicPlayer').paused);
  async function saveAndDecodeMix(title,trigger,verify){
    await mixPage.locator('#rtrnShowTitle').fill(title);
    await mixPage.locator('#rtrnRecordQuick').click();
    await mixPage.waitForFunction(()=>!document.getElementById('rtrnStopRecordQuick').disabled,null,{timeout:15000});
    await trigger();
    await mixPage.waitForTimeout(1800);
    await mixPage.locator('#rtrnStopRecordQuick').click();
    await mixPage.waitForFunction(()=>document.getElementById('rtrnSaveFeedback').textContent.includes('Show saved in this browser'),null,{timeout:20000});
    const [download]=await Promise.all([mixPage.waitForEvent('download'),mixPage.locator('#rtrnDownloadQuick').click()]);
    const media=await downloadedMedia(download),peak=peakAudio(media.file);
    assert(media.duration>1&&peak>-60,`${title} is missing audible program audio: ${peak} dB`);
    if(verify)await verify(media);
    return peak;
  }
  const musicPeak=await saveAndDecodeMix('RTRN music mix verification',async()=>{
    const volume=await mixPage.locator('#rtrnMusicLevel').textContent();
    await mixPage.locator('#rtrnMicQuick').click();
    await mixPage.waitForFunction(()=>!document.getElementById('rtrnMicQuick').disabled&&!document.getElementById('rtrnSilentRecording').checked,null,{timeout:15000});
    await mixPage.locator('#rtrnMicQuick').click();
    assert(await mixPage.locator('#rtrnSilentRecording').isChecked());
    assert.equal(await mixPage.locator('#rtrnMusicLevel').textContent(),volume);
    assert(await mixPage.locator('#musicPlayer').evaluate(el=>!el.paused),'Music continues after the mic is muted');
  });
  await mixPage.locator('#rtrnStopMusicQuick').click();
  await mixPage.locator('#audienceFold > summary').click();
  const effectPeak=await saveAndDecodeMix('RTRN effect mix verification',async()=>{
    await mixPage.locator('[data-reaction="news"]').click();
    await mixPage.waitForFunction(()=>document.getElementById('effectStatus').textContent.includes('NEWS sound playing'));
  });
  const applausePeak=await saveAndDecodeMix('RTRN bundled applause verification',async()=>{
    await mixPage.locator('#rtrnQuickFXSelect').selectOption('clap');
    const beforeFxScene=await mixPage.locator('#sceneStatus').textContent();
    await mixPage.locator('#rtrnQuickFXPlay').click();
    assert.equal(await mixPage.locator('#sceneStatus').textContent(),beforeFxScene);
    await mixPage.waitForFunction(()=>document.getElementById('effectStatus').textContent.includes('CLAP sound playing'));
  });
  assert(applausePeak>-55,'Applause must be present in the saved video with no music or microphone');
  // Use a synthetic 440 Hz microphone so a decoded pitch change is measurable.
  await mixPage.locator('#rtrnQuickFXStop').click();
  // The recording fold may close after saving; use the always-visible quick mic control.
  if(await mixPage.locator('#rtrnSilentRecording').isChecked())await mixPage.locator('#rtrnMicQuick').click();
  assert(!(await mixPage.locator('#rtrnSilentRecording').isChecked()),'Host microphone is enabled for the character pitch test');
  await mixPage.evaluate(()=>{
    const media=navigator.mediaDevices,original=media.getUserMedia.bind(media);
    media.getUserMedia=async constraints=>{
      if(!constraints.audio||constraints.video)return original(constraints);
      const ctx=new AudioContext(),tone=ctx.createOscillator(),gain=ctx.createGain(),dest=ctx.createMediaStreamDestination();
      tone.frequency.value=440;gain.gain.value=.15;tone.connect(gain);gain.connect(dest);tone.start();await ctx.resume();
      window.RTRNTestCharacterSource={ctx,tone};
      return dest.stream;
    };
  });
  await mixPage.locator('#rtrnCharacterSeat').selectOption('1');
  await mixPage.locator('#rtrnCharacterPreset').selectOption('chipmunk');
  await saveAndDecodeMix('RTRN character pitch verification',async()=>{
    assert.equal(await mixPage.locator('#rtrnCharacterVoice').getAttribute('data-backend'),'worklet');
    assert.equal(await mixPage.locator('#rtrnCharacterVoiceStatus').isHidden(),true);
    await mixPage.waitForFunction(()=>window.RTRNRecorder.voiceLevel()>.001,null,{timeout:10000});
  },({file})=>{
    const pcm=execFileSync('ffmpeg',['-v','error','-ss','0.7','-i',file,'-t','0.7','-vn','-ac','1','-ar','8000','-f','f32le','pipe:1']);
    assert(pcm.length>=8000,'Decoded audio contains enough samples');
    const samples=Array.from({length:Math.floor(pcm.length/4)},(_,i)=>pcm.readFloatLE(i*4));
    let dominant=0,maxPower=-1;
    for(let hz=300;hz<=850;hz+=2){
      let re=0,im=0;
      for(let i=0;i<samples.length;i++){const phase=2*Math.PI*hz*i/8000;re+=samples[i]*Math.cos(phase);im+=samples[i]*Math.sin(phase)}
      const power=re*re+im*im;if(power>maxPower){maxPower=power;dominant=hz}
    }
    assert(dominant>570&&dominant<800,'Saved microphone pitch should be shifted above 440 Hz; measured '+dominant);
    console.log('Decoded character microphone pitch:',dominant,'Hz');
  });
  await mixPage.evaluate(()=>{const source=window.RTRNTestCharacterSource;source.tone.stop();return source.ctx.close()});
  assert.deepEqual(mixErrors,[],'No browser errors during program audio mix checks');
  await mixPage.close();
  console.log(`Downloaded microphone-free music and sound-effect mixes contain audio: ${musicPeak} and ${effectPeak} dB.`);
  assert.deepEqual(desktopErrors,[],'No uncaught desktop browser errors');

} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}

// Creekside seats, editable signs, and their pixels in a saved recording.
await import("./creek-scene.mjs");

// Check the fan set’s two cameras and user-editable photo signs in the recorded output.
await import("./mothership-scene.mjs");

await import("./spaceship-scene.mjs");

await import("./castle-scene.mjs");

await import("./four-panel-scenes.mjs");

await import("./gothic-fireside.mjs");
await import("./mount-shasta-lemurian-cave.mjs");
await import("./lemurian-crystal-city.mjs");
await import("./friday-night-sports-booth.mjs");

await import("./snowy-cabin-porch.mjs");
await import("./summer-fishing-lake.mjs");
await import("./offroad-ridge-jump.mjs");
await import("./limo-after-dark.mjs");
await import("./white-horses-buggy.mjs");
await import("./super-beetle-parade.mjs");
await import("./funny-car-scenes.mjs");
await import("./sidecar-sunday.mjs");
await import("./helicopter-lake-tour.mjs");

await import("./abandoned-house.mjs");

await import("./submarine-reef-dive.mjs");

await import("./high-noon-saloon.mjs");

await import("./retro-burger-counter.mjs");

await import("./pizza-arcade-ball-pit.mjs");

await import("./grocery-checkout.mjs");

await import("./hot-dog-limo.mjs");

await import("./midnight-drive-thru.mjs");

await import("./novas-fry-truck.mjs");

await import("./sidewalk-hot-dog-stand.mjs");

await import("./tacos-and-sundaes.mjs");

await import("./weather-storm-and-aurora.mjs");

await import("./turn-four-speedway.mjs");

await import("./bark-speedway.mjs");

await import("./comedy-sketches.mjs");

await import("./under-the-stars.mjs");

await import("./midnight-lounge.mjs");

await import("./movie-theater.mjs");

await import("./outdoor-screens.mjs");


