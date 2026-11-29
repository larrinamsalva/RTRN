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
assert.equal(scenes.length,33,'The 28 original scenes and five added studio sets must remain available');
console.log(`Static audit passed: ${scripts.length} scripts, ${ids.length} control IDs, ${scenes.length} scenes and their local assets.`);
