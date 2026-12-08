# Roads to Recognition Network — RTRN Studio

A browser-based control room for recognition tributes, podcasts and comedy. The scene picker contains 35 built-in scenes, including Creekside Conversation and Mothership Sidewalk. The collapsible categories have search and favorites. Camera, media, prerecorded interviews, photo frames, music, sound effects, recording and editing remain in the existing studio.

**Creekside Conversation:** Under **Scenes → Outdoor Studios**, this background opens with a Host camera and a Guest camera on separate boulders. Use **Photos & Frames** to upload or choose saved pictures for the left and right creek trail signs. **Solo** hides the guest without moving the host.

**Mothership Sidewalk · Fan Set (21+):** Under **Scenes → Specialty Studios**, two camera boxes sit over the sidewalk chairs. Put your own images in the left and right wall signs through **Photos & Frames**. This is an unofficial fan-inspired recreation, not affiliated with the venue or show.

The **Control Room · 12 sections** guide below the preview opens the real setup, scene, guest, camera, interview, music, photo, recording, editor, saved show, help and settings controls. Saved Recordings and Video Editor have separate collapsible panels; neither must be opened to use the always-visible camera and recording shortcuts. All panels start closed until selected.

## Status

- The public studio from the latest merged `main` branch is [RTRN Studio](https://larrinamsalva.github.io/RTRN/). A pull request is not reflected on that address until it is merged and GitHub Pages finishes publishing.
- [RTRN Show Workspace](https://rtrn-show-workspace.larrina.chatgpt.site) is the separate place for planning and testing notes; the studio has an **Open Show Workspace** link. No show media is transferred automatically.
- The automated static audit checks scripts, control IDs, scene artwork and local links. The browser smoke test covers mobile layout, recording, editing, media playback and desktop workflows. Real Android and Windows cameras, Bluetooth routing, recording sound and downloads still need device testing.
- **Invite guest** opens the live room controls in the current scene. Select **Create guest room**, then **Copy invitation** and send the room link privately. On their phone, the guest opens it in their browser, taps **Join guest room**, and allows camera and microphone. Supported two-person layouts use the second seat; other scenes retain their layout and show the guest in a corner box. Playback depends on network connectivity. The host can record the call using the existing recording controls; **End guest call** disconnects the room and does not change the selected scene.
- The studio is not itself a public livestreaming service.

## Privacy and storage

Uploads, scripts, and recordings are stored locally in the browser. **Stop & save** saves the recording to the browser library and confirms the result directly below the preview. **Open Saved Recordings** shows the browser copy. Tap **Download finished show** below the preview to keep a separate file in the device's Downloads area. If browser storage is full or unavailable, the result says so and keeps the download available; download before leaving the tab. Back up the library before changing browsers, devices or site addresses; local data does not automatically transfer. Do not commit personal photos, recordings, or credentials. The public repository contains the studio software and bundled artwork/audio, not the user's media library.

## Development and release

Serve the repository over HTTPS (or localhost for development). Run `node tests/studio-static-audit.mjs`; for browser checks run `npm install --no-save --no-package-lock playwright@1.56.1`, `npx playwright install chromium`, then `node tests/studio-smoke.mjs`. Release only after automated checks and the relevant real-device tests. Keep the source and existing design assets intact.

The root `index.html` is a self-contained static site hosted by GitHub Pages. The studio is not a public livestreaming service, and the Show Workspace does not store recordings from the studio.
