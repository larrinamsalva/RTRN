// Program output (0) is for recording only. Output 1 is MUSIC ONLY for monitoring.
// Never route output 0 to speakers: it contains live microphone and guest speech.
const coefficient = (seconds) => 1 - Math.exp(-1 / (seconds * sampleRate));
const finiteSample = (x) => Number.isFinite(x) ? Math.max(-8, Math.min(8, x)) : 0;
const sample = (input, channel, i) => finiteSample((input?.[channel] || input?.[0])?.[i]);
const jsDuck = (previous, envelope, attack, release) => {
  const target = 1 - 0.70 * Math.max(0, Math.min(1, (envelope - 0.018) / 0.102));
  return previous + (target - previous) * (target < previous ? attack : release);
};
const jsLimit = (previous, peak, release) =>
  Math.min(peak > 0.89 ? 0.89 / peak : 1, previous + (1 - previous) * release);

class RTRNHDMixer extends AudioWorkletProcessor {
  constructor(options) {
    super();
    this.duck = jsDuck;
    this.limit = jsLimit;
    let backend = 'javascript';
    try {
      const module = options.processorOptions?.wasmModule;
      if (module) {
        const {exports} = new WebAssembly.Instance(module);
        if (typeof exports.rtrn_duck_gain === 'function' && typeof exports.rtrn_limit_gain === 'function') {
          this.duck = exports.rtrn_duck_gain;
          this.limit = exports.rtrn_limit_gain;
          backend = 'rust-wasm';
        }
      }
    } catch (_) { /* preserve audio with the equivalent JS implementation */ }
    this.envelope = 0;
    this.musicGain = 1;
    this.masterGain = 1;
    this.envAttack = coefficient(0.005);
    this.envRelease = coefficient(0.12);
    this.duckAttack = coefficient(0.015);
    this.duckRelease = coefficient(0.25);
    this.limitRelease = coefficient(0.10);
    this.duckEnabled = options.processorOptions?.duckEnabled !== false;
    this.port.onmessage = ({data}) => {
      if (data?.type === 'duck-enabled') this.duckEnabled = data.enabled === true;
    };
    this.port.postMessage({type: 'backend', backend});
  }
  process(inputs, outputs) {
    const program = outputs[0], monitor = outputs[1];
    if (!program?.[0]) return true;
    const [voice, music, effects] = inputs;
    for (let i = 0; i < program[0].length; i++) {
      const vl = sample(voice, 0, i), vr = sample(voice, 1, i);
      const peakVoice = Math.max(Math.abs(vl), Math.abs(vr));
      this.envelope += (peakVoice - this.envelope) *
        (peakVoice > this.envelope ? this.envAttack : this.envRelease);
      this.musicGain = this.duck(this.musicGain, this.duckEnabled ? this.envelope : 0,
        this.duckAttack, this.duckRelease);
      const ml = sample(music, 0, i) * this.musicGain;
      const mr = sample(music, 1, i) * this.musicGain;
      const left = vl + ml + sample(effects, 0, i);
      const right = vr + mr + sample(effects, 1, i);
      this.masterGain = this.limit(this.masterGain, Math.max(Math.abs(left), Math.abs(right)), this.limitRelease);
      program[0][i] = left * this.masterGain;
      if (program[1]) program[1][i] = right * this.masterGain;
      // The separate monitor output must never include live voice or effects.
      if (monitor?.[0]) monitor[0][i] = Math.max(-0.89, Math.min(0.89, ml));
      if (monitor?.[1]) monitor[1][i] = Math.max(-0.89, Math.min(0.89, mr));
    }
    return true;
  }
}
registerProcessor('rtrn-hd-mixer', RTRNHDMixer);
