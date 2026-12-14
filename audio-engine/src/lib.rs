//! Small, allocation-free DSP kernels for the RTRN browser mixer.
//! The worklet owns per-instance state; the WASM module has no shared mutable state.

/// Smooth music attenuation in response to the speech envelope.
#[no_mangle]
pub extern "C" fn rtrn_duck_gain(previous: f32, envelope: f32, attack: f32, release: f32) -> f32 {
    let activity = ((envelope - 0.018) / 0.102).clamp(0.0, 1.0);
    let target = 1.0 - 0.70 * activity;
    let coefficient = if target < previous { attack } else { release };
    previous + (target - previous) * coefficient
}

/// Stereo-linked peak protection: immediate attenuation, gradual recovery.
/// Ceiling is about -1 dBFS sample peak (not a true-peak or LUFS meter).
#[no_mangle]
pub extern "C" fn rtrn_limit_gain(previous: f32, peak: f32, release: f32) -> f32 {
    let safe = if peak > 0.89 { 0.89 / peak } else { 1.0 };
    let recovered = previous + (1.0 - previous) * release;
    safe.min(recovered)
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn ducking_and_recovery() {
        let mut gain = 1.0;
        for _ in 0..1000 { gain = rtrn_duck_gain(gain, 0.2, 0.01, 0.001); }
        assert!((gain - 0.3).abs() < 0.001);
        for _ in 0..10000 { gain = rtrn_duck_gain(gain, 0.0, 0.01, 0.001); }
        assert!(gain > 0.999);
    }
    #[test]
    fn linked_limiter_protects_peaks() {
        let gain = rtrn_limit_gain(1.0, 3.0, 0.001);
        assert!(gain * 3.0 <= 0.890001);
        let next = rtrn_limit_gain(gain, 0.1, 0.001);
        assert!(next > gain && next < 1.0);
        assert_eq!(rtrn_limit_gain(1.0, 0.3, 0.001), 1.0);
    }
}
