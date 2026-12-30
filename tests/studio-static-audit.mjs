import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const html=readFileSync(resolve(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
assert(scripts.length>0,'Studio must contain working scripts');
scripts.forEach(([,code],index)=>new vm.Script(code,{filename:`studio-script-${index+1}`}));

// Only inspect actual document markup, not HTML strings in JavaScript or CSS.
const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');
const ids=[...markup.matchAll(/\bid=(['"])(.*?)\1/g)].map(match=>match[2]);
const duplicates=ids.filter((id,index)=>ids.indexOf(id)!==index);
assert.deepEqual(duplicates,[],'Duplicate HTML IDs can send buttons to the wrong control');
const knownIds=new Set(ids);
for(const [,attribute,,value] of markup.matchAll(/\b(src|href)=(['"])(.*?)\2/g)){
  if(value.startsWith('#')){assert(knownIds.has(value.slice(1)),`Missing link target: ${value}`);continue;}
  if(!value||/^(?:https?:|data:|blob:|mailto:|tel:|ms-|\/\/)/i.test(value))continue;
  assert(!value.startsWith('javascript:'),'Unsafe inline link');
  const target=decodeURIComponent(value.split(/[?#]/)[0]);
  assert(existsSync(resolve(root,target)),`Missing local ${attribute}: ${target}`);
}

const definition=html.match(/const SCENES=(\[[\s\S]*?\]);/);
assert(definition,'Scene catalog must exist');
const scenes=vm.runInNewContext('('+definition[1]+')');
const sceneIds=scenes.map(scene=>scene.id);
assert.equal(new Set(sceneIds).size,sceneIds.length,'Scene IDs must be unique');
const catalog=html.match(/const SCENE_CATEGORY_IDS=(\{[\s\S]*?\});/);
assert(catalog,'Scene categories must exist');
const categorized=Object.values(vm.runInNewContext('('+catalog[1]+')')).flat();
assert.deepEqual([...categorized].sort(),[...sceneIds].sort(),'Every built-in scene must appear exactly once in the picker');
const fastFood=vm.runInNewContext('('+catalog[1]+')')['Fast Food'];
assert.equal(fastFood.length,18,'Eight existing and ten new Fast Food scenes');
const fastFoodDefinition=html.match(/const NEW_FAST_FOOD_PRESETS=(\{[\s\S]*?\});/);
assert(fastFoodDefinition,'New food camera presets must exist');
const fastFoodPresets=vm.runInNewContext('('+fastFoodDefinition[1]+')');
assert.equal(Object.keys(fastFoodPresets).length,10,'All new food scenes have custom two-seat geometry');
for(const [id,preset] of Object.entries(fastFoodPresets)){
  assert(fastFood.includes(id),'New food set is in the right category: '+id);
  for(const seat of ['one','two']){
    const x=preset[seat+'X'],y=preset[seat+'Y'],w=preset[seat+'Size'],h=preset[seat+'Height'];
    assert([x,y,w,h].every(Number.isFinite)&&x>=0&&y>=4&&w>=9&&h>0&&x+w<=100&&y+h<82,'Food camera box stays within the stage: '+id+'/'+seat);
  }
  assert(preset.oneX+preset.oneSize<preset.twoX,'Food camera seats do not overlap: '+id);
}

const newsSets=vm.runInNewContext('('+catalog[1]+')')['News Casting Studios'];
const newsDeskDefinition=html.match(/const NEWS_DESK_PRESETS=(\{[\s\S]*?\});/);
assert(newsDeskDefinition,'New news sets have desk-aligned geometry');
const newsDesks=vm.runInNewContext('('+newsDeskDefinition[1]+')');
assert.equal(Object.keys(newsDesks).length,5);
for(const [id,preset] of Object.entries(newsDesks)){
  assert(newsSets.includes(id),'New anchor desk is in News Casting Studios: '+id);
  assert(preset.deskEdge>45&&preset.deskEdge<75,'Tabletop must be inside the stage');
  assert.equal(preset.soloX+preset.soloSize/2,50,'Solo anchor is centered');
  assert(preset.soloSize>preset.oneSize&&preset.soloY<preset.oneY,'Solo anchor is larger than the two-seat camera');
  assert(preset.oneX+preset.oneSize<preset.twoX&&preset.twoX+preset.twoSize<=100,'Two news anchors fit without overlap');
}
const headShots=vm.runInNewContext('('+catalog[1]+')')['Head Shots'];
assert.equal(headShots.length,48,'Forty-eight Head Shots costume sets');
assert(headShots.every(id=>id.startsWith('headshots-')),'Head Shots has its own distinct scene category');
const faceDefinition=html.match(/const HEAD_SHOT_DEFAULT_FACES=(\{[\s\S]*?\});/);
assert(faceDefinition,'Default costume faces must exist');
const faceAssignments=vm.runInNewContext('('+faceDefinition[1]+')');
assert.deepEqual(Object.keys(faceAssignments).sort(),[...headShots].sort(),'All existing Head Shots sets have default faces');
const geometryDefinition=html.match(/const HEAD_SHOT_SEATS=(\{[\s\S]*?\});/);
const costumeDefinition=html.match(/const HEAD_SHOT_COSTUMES=(\{[\s\S]*?\});/);
assert(geometryDefinition&&costumeDefinition,'Costume geometry and names exist');
const geometry=vm.runInNewContext('('+geometryDefinition[1]+')'),costumes=vm.runInNewContext('('+costumeDefinition[1]+')');
assert.equal(Object.values(geometry).filter(seats=>seats.length===6).length,32,'Thirty-two six-seat Head Shots');
assert.equal(Object.values(geometry).filter(seats=>seats.length===5).length,16,'Existing five-seat Head Shots preserved');
assert.equal(costumes['headshots-stadium-rock-concert'][0],'Pink keyboardist · center right','Concert host starts as the woman keyboardist');
assert.equal(costumes['headshots-wrestling-showdown'][0],'Pink champion · left','Wrestling host starts as the woman champion');
assert.equal(faceAssignments['headshots-stadium-rock-concert'][1],3,'Concert default face follows its physical costume');
assert.equal(faceAssignments['headshots-wrestling-showdown'][1],0,'Wrestling default face follows its physical costume');
// Office meeting faces are all distinct and fully visible over the meeting desk.
const manor=geometry['headshots-mayhem-manor'];
assert.equal(manor?.length,6,'Mayhem Manor has six separate character faces');
assert(manor.every((face,i)=>i===0||manor[i-1].x+manor[i-1].size<face.x),'Mayhem Manor face openings do not overlap');
assert.equal(costumes['headshots-mayhem-manor'][0],'Mad inventor · far left');
const officeHeadShots=["headshots-executive-office-meeting","headshots-creative-office-meeting","headshots-monday-office-meeting"];
for(const id of officeHeadShots){
  assert(headShots.includes(id)&&geometry[id].length===6,'Six-person office Head Shot: '+id);
  const faces=[...geometry[id]].sort((a,b)=>a.x-b.x);
  assert(faces.every((face,i)=>i===0||faces[i-1].x+faces[i-1].size<face.x),'Office faces do not overlap: '+id);
}
assert.equal(costumes[officeHeadShots[0]][0],'Royal-blue blazer · left');
assert.equal(costumes[officeHeadShots[2]][0],'Red supervisor blazer · center right');
for(const scene of headShots){
  assert([5,6].includes(geometry[scene].length),'Each set has five or six seats');
  assert.equal(costumes[scene].length,geometry[scene].length,'Selectable costume names match geometry');
  for(const f of geometry[scene]){
    assert([f.x,f.y,f.size,f.height].every(Number.isFinite),'Face geometry must be finite: '+scene);
    assert(f.x>=0&&f.y>=0&&f.size>0&&f.height>0&&f.x+f.size<=100&&f.y+f.height<=100,'Face geometry fits the canvas: '+scene);
  }
}
for(const [scene,[atlas,...faces]] of Object.entries(faceAssignments)){
  assert(['adult','senior','specialty','alien'].includes(atlas),'Unknown face atlas for '+scene);
  assert.equal(faces.length,geometry[scene].length,'One default face per costume');
  assert(faces.every(n=>Number.isInteger(n)&&n>=0&&n<10),'Invalid portrait index for '+scene);
}
const artStart=html.indexOf('const ART = ')+12;
assert(artStart>=12,'Embedded artwork must exist');
const artEnd=html.indexOf('};',artStart)+1;
assert(artEnd>artStart,'Embedded artwork must be complete');
const artKeys=new Set([
  ...Object.keys(JSON.parse(html.slice(artStart,artEnd))),
  ...[...html.matchAll(/\bART\.(\w+)\s*=/g)].map(match=>match[1])
]);
for(const scene of scenes)assert(artKeys.has(scene.img),`Missing artwork for ${scene.id}: ${scene.img}`);
for(const [,name] of html.matchAll(/\bART\.\w+\s*=\s*new URL\(['"]([^'"]+)['"]/g)){
  assert(existsSync(resolve(root,name)),`Missing scene asset: ${name}`);
}
assert.equal(scenes.length,189,'Existing scenes and the new custom-built sets must remain available');
console.log(`Static audit passed: ${scripts.length} scripts, ${ids.length} control IDs, ${scenes.length} scenes and their local assets.`);
