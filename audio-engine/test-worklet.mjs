import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const wasm = await WebAssembly.compile(await readFile(process.argv[2] || new URL(
  './target/wasm32-unknown-unknown/release/rtrn_audio_hd.wasm', import.meta.url)));
const code = await readFile(new URL('./rtrn-hd-worklet.js', import.meta.url), 'utf8');
const block = (v) => [new Float32Array(128).fill(v), new Float32Array(128).fill(v)];
function test(module, rate) {
  let Processor, backend;
  class Base { constructor() { this.port = {postMessage: (data) => {backend = data.backend;}}; } }
  vm.runInNewContext(code, {AudioWorkletProcessor: Base, sampleRate: rate, WebAssembly,
    registerProcessor: (_, ctor) => {Processor = ctor;}});
  const p = new Processor({processorOptions: {wasmModule: module}});
  assert.equal(backend, module ? 'rust-wasm' : 'javascript');
  const run = (v,m,e) => {
    const out = [block(0), block(0)];
    assert.equal(p.process([block(v),block(m),block(e)], out), true);
    for (const x of out[0].flatMap(a => [...a])) {
      assert(Number.isFinite(x) && Math.abs(x) <= 0.890001);
    }
    return out;
  };
  const baseline = run(0,0.2,0)[1][0][127];
  assert(Math.abs(baseline - 0.2) < 1e-6);
  for (let i=0;i<Math.ceil(rate * .5 / 128);i++) run(0.3,0.2,0);
  const ducked = run(0.3,0.2,0)[1][0][127];
  assert(ducked < 0.08 && ducked > 0.05);
  const voiceOnly = run(0.8,0,0.8);
  assert.equal(voiceOnly[1][0][127],0); // no live mic/effect in monitor
  run(2,2,2);
  for (let i=0;i<Math.ceil(rate * 3 / 128);i++) run(0,0.2,0);
  assert(run(0,0.2,0)[1][0][127] > 0.19);
  p.port.onmessage({data:{type:'duck-enabled',enabled:false}});
  for (let i=0;i<Math.ceil(rate * 3 / 128);i++) run(0.3,0.2,0);
  assert(run(0.3,0.2,0)[1][0][127] > 0.19);
  const empty = [block(0),block(0)];
  p.process([[],[],[]],empty);
  assert(empty.every(output => output.every(channel => channel.every(x => x === 0))));
  return ducked;
}
for (const rate of [44100,48000]) {
  const a = test(wasm,rate), b = test(null,rate);
  assert(Math.abs(a-b)<0.0001, 'WASM and fallback should agree');
}
console.log('Rust WASM and JS fallback DSP tests passed at 44.1 and 48 kHz.');
