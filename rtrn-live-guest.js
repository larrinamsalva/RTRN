/* RTRN host controls. The invitation is shareable; the host key is not. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const hosted = 'https://rtrn-guest-call-test.larrina.chatgpt.site';
  const bridge = window.RTRNLiveGuestBridge;
  let current = null, creating = false;
  const note = message => { $('rtrnLiveGuestStatus').textContent = message; };
  const link = room => new URL('/guest.html?room=' + encodeURIComponent(room.code), hosted).href;
  const route = room => '/api/rooms/' + encodeURIComponent(room.code);
  async function api(path, options = {}, room = null) {
    const res = await fetch(hosted + path, {
      cache: 'no-store', credentials: 'omit', ...options,
      headers: {'Content-Type':'application/json', ...(room ? {'x-rtrn-room-key':room.hostKey} : {})}
    });
    let data;
    try { data = await res.json(); } catch { throw new Error('Guest room service did not respond.'); }
    if (!res.ok) throw Object.assign(new Error(data.error || 'Guest room request failed.'), {status:res.status});
    return data;
  }
  const show = () => {
    $('rtrnLiveGuestLink').value = current ? link(current) : '';
    $('rtrnLiveGuestCreate').disabled = creating || !!current;
    $('rtrnLiveGuestEnd').disabled = !current;
    $('rtrnLiveGuestCopy').disabled = !current;
    $('rtrnLiveGuestMessenger').hidden = !current;
  };
  function controls() {
    $('rtrnLiveGuestTools').hidden = false;
    $('rtrnInviteQuick').setAttribute('aria-expanded','true');
    $('rtrnLiveGuestTools').scrollIntoView({block:'nearest'});
    (current ? $('rtrnLiveGuestLink') : $('rtrnLiveGuestCreate')).focus({preventScroll:true});
  }
  function clearPeer(room) {
    clearTimeout(room.connectTimer);
    room.peer?.close(); room.peer = null; room.ice = [];
    bridge.detach(); $('rtrnLiveGuestListen').hidden = true;
  }
  function clearRoom(room) {
    current = null; clearTimeout(room.pollTimer); clearPeer(room);
    for (const track of room.mic.getTracks()) track.stop();
    show();
  }
  async function beginPeer(room) {
    if (current !== room || room.peer) return;
    const camera = room.camera.getVideoTracks().find(t=>t.readyState==='live');
    const mic = room.mic.getAudioTracks().find(t=>t.readyState==='live');
    if (!camera || !mic) { note('Your camera or microphone stopped. End this guest room and create a new one.'); return; }
    const peer = new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]});
    let offerSent=false;
    const hostIce=[];
    room.peer=peer;
    const incoming = new MediaStream(), local = new MediaStream([camera,mic]);
    const live = () => current===room && room.peer===peer;
    const send = (type,data) => api(route(room)+'/signals',{method:'POST',body:JSON.stringify({type,data})},room);
    for(const track of local.getTracks())peer.addTrack(track,local);
    peer.onicecandidate = e => {
      if(!live()||!e.candidate)return;
      const candidate=e.candidate.toJSON();
      if(!offerSent)hostIce.push(candidate);
      else send('ice',candidate).catch(()=>{if(live())note('Connection interrupted. Ask the guest to rejoin.');});
    };
    function present(){
      if(!live()||peer.connectionState!=='connected'||!incoming.getTracks().length)return;
      bridge.attach(incoming).catch(()=>{if(live())$('rtrnLiveGuestListen').hidden=false;});
    }
    peer.ontrack = e => {if(live()){incoming.addTrack(e.track);present();}};
    peer.onconnectionstatechange = () => {
      if(!live())return;
      if(peer.connectionState==='connected'){clearTimeout(room.connectTimer);present();note('Guest connected in your current scene.');}
      if(['failed','disconnected'].includes(peer.connectionState))note('Guest media disconnected. Try rejoining, or use the same Wi-Fi for a test.');
    };
    try {
      await peer.setLocalDescription(await peer.createOffer());
      if(!live())return;
      await send('offer',{type:peer.localDescription.type,sdp:peer.localDescription.sdp});
      if(!live())return;
      offerSent=true;
      for(const cand of hostIce.splice(0))await send('ice',cand);
      if(!live())return;
      note('Guest joined. Connecting their camera and microphone…');
      room.connectTimer=setTimeout(()=>{if(live()&&peer.connectionState!=='connected')note('The guest joined but media has not connected. Try the same Wi-Fi or have them rejoin.');},20000);
    } catch(err){if(live()){clearPeer(room);throw err;}}
  }
  async function onSignal(room,message){
    if(message.type==='joined'){clearPeer(room);await beginPeer(room);}
    else if(message.type==='answer'&&room.peer){
      await room.peer.setRemoteDescription(message.data);
      for(const candidate of room.ice.splice(0))await room.peer.addIceCandidate(candidate).catch(()=>{});
    }else if(message.type==='ice'&&room.peer){
      if(room.peer.remoteDescription)await room.peer.addIceCandidate(message.data).catch(()=>{});
      else room.ice.push(message.data);
    }else if(message.type==='hangup'){clearPeer(room);note('Guest left. You can share the same room link again.');}
  }
  async function poll(room) {
    if(current!==room)return;
    try{
      const data=await api(route(room)+'/signals?since='+room.since+'&t='+Date.now(),{},room);
      if(current!==room)return;
      for(const message of data.signals){if(current!==room)return;room.since=Math.max(room.since,message.id);await onSignal(room,message);}
      if(current!==room)return;
      if(!data.hasGuest&&room.peer){clearPeer(room);note('Guest left. This room is still open.');}
      else if(data.hasGuest&&!room.peer)await beginPeer(room);
    }catch(err){
      if(current!==room)return;
      if(err.status===404||err.status===403){clearRoom(room);note('This guest room closed. Create a new one to invite again.');return;}
      note('Guest room: '+err.message);
    }
    if(current===room)room.pollTimer=setTimeout(()=>poll(room),1100);
  }
  async function create(){
    if(creating||current)return;
    creating=true;show();note('Checking camera and microphone permissions…');
    let mic;
    try{
      if(!window.RTCPeerConnection||!navigator.mediaDevices?.getUserMedia)throw new Error('Open the live studio in Chrome or Edge and allow camera and microphone.');
      const camera=await bridge.getCamera();
      if(!camera?.getVideoTracks().length)throw new Error('Allow camera access and try again.');
      mic=await bridge.getMic();
      const data=await api('/api/rooms',{method:'POST',body:'{}'});
      if(!data.code||!data.hostKey)throw new Error('No room was created.');
      current={...data,camera,mic,since:0,ice:[],peer:null};
      note('Room ready. Copy the invitation and send it to your guest.');poll(current);
    }catch(err){mic?.getTracks().forEach(t=>t.stop());note('Could not start a guest room: '+err.message);}
    finally{creating=false;show();}
  }
  async function end(){
    if(!current)return;
    const room=current;clearRoom(room);note('Ending guest room…');
    try{await api(route(room),{method:'DELETE'},room);if(!current)note('Guest room ended. Your scene is unchanged.');}
    catch{if(!current)note('Call closed on this device. The host tab is no longer sharing your camera.');}
  }
  async function copy(){
    if(!current)return;
    try{await navigator.clipboard.writeText('Join me in RTRN: '+link(current));note('Invitation copied. Paste it into your guest’s chat.');}
    catch{$('rtrnLiveGuestLink').focus();$('rtrnLiveGuestLink').select();note('Copy the selected room link and send it to your guest.');}
  }
  for(const id of ['rtrnInviteQuick','rtrnOpenGuestTest'])$(id).addEventListener('click',controls);
  $('rtrnLiveGuestCreate').addEventListener('click',create);
  $('rtrnLiveGuestEnd').addEventListener('click',end);
  $('rtrnLiveGuestCopy').addEventListener('click',copy);
  $('rtrnLiveGuestListen').addEventListener('click',()=>{
    bridge.listen().then(()=>{$('rtrnLiveGuestListen').hidden=true;}).catch(()=>note('Allow this tab to play audio, then try again.'));
  });
  window.addEventListener('pagehide',()=>{
    if(!current)return;
    const room=current;clearRoom(room);api(route(room),{method:'DELETE',keepalive:true},room).catch(()=>{});
  });
  show();
})();
