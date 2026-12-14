// Future studio integration: build the candidate node before changing any live connections.
export async function createHDMixer(context, {duckEnabled = true, onBackend = () => {}} = {}) {
  if (!context.audioWorklet || typeof AudioWorkletNode !== 'function') {
    throw new Error('AudioWorklet unavailable; retain the existing studio mixer.');
  }
  const workletURL = new URL('./rtrn-hd-worklet.js', import.meta.url);
  const wasmURL = new URL('./rtrn_audio_hd.wasm', import.meta.url);
  const [, wasmModule] = await Promise.all([
    context.audioWorklet.addModule(workletURL.href),
    (async () => {
      try {
        const response = await fetch(wasmURL);
        if (!response.ok) return null;
        return await WebAssembly.compile(await response.arrayBuffer());
      } catch (_) { return null; }
    })()
  ]);
  const node = new AudioWorkletNode(context, 'rtrn-hd-mixer', {
    numberOfInputs: 3, numberOfOutputs: 2, outputChannelCount: [2, 2],
    channelCount: 2, channelCountMode: 'explicit',
    processorOptions: {wasmModule, duckEnabled}
  });
  node.port.onmessage = ({data}) => {
    if (data?.type === 'backend') onBackend(data.backend);
  };
  return node;
}
