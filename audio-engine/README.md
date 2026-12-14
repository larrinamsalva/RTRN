# RTRN Studio HD — Phase 1 (draft)

An experimental in-browser audio DSP engine, not a separate app. The live index.html is deliberately unchanged in this phase. Nothing is published to the production studio. Rust handles music ducking and stereo-linked sample-peak limiting; AudioWorklet maintains state and routes sources. JavaScript fallback is mathematically equivalent. Noise suppression, EQ, presets, loudness measurement, encoding changes, video improvements and true-peak limiting are not implemented by this prototype.

## Build and test

Run cargo test --manifest-path audio-engine/Cargo.toml, then rustup target add wasm32-unknown-unknown, then cargo build --manifest-path audio-engine/Cargo.toml --release --target wasm32-unknown-unknown, then node audio-engine/test-worklet.mjs. CI builds and uploads WASM as an artifact only; a later reviewed deployment must deliver the generated WASM at audio-engine/rtrn_audio_hd.wasm. Do not require users to install Rust.

## Integration gate

The current studio already has voiceBus, musicBus, voiceCompressor, destination, and direct monitoring for music/guests/effects. Use the new bridge only when not recording. Route compressed speech to input 0, user-adjusted music to input 1, separate effects to input 2. Route output 0 to MediaStreamDestination ONLY; it includes microphone and guest audio. Output 1 is ducked music-only monitoring; keep existing independent guest and FX playback exactly once. Never monitor the live mic. Do not reroute external media that cannot legally or technically be captured. Keep original connections until the candidate is ready; on errors restore the original graph, avoid duplicate connections and verify no audio loss. Treat microphone permission and silent recording as existing studio requirements. Preserve every scene, guest invitation, saved recording, volume control and current URL.

Before wiring into production: verify native tests and WASM tests in CI; exercise the worklet in real Chromium and Safari/Android if available; inspect CPU and timing; measure sample peaks, listen to matched recordings with overlapping speech/music/FX and guest clips, test device and permission changes, recording/save/replay, and verify the fallback. Keep a simple user-facing ducking toggle and accurate backend status. Do not claim subjective quality or mobile success before physical device testing.
