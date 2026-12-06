import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'midnight-drive-thru',title:'Midnight Drive-Thru',asset:'midnight-drive-thru.jpg',
  signPrefix:'midnight-drive-thru-frame-', top:[26.1,43.15], bottom:[[49.25,50.65],[67.15,68.35]],
  centers:[22.6,85.55], minSeatWidth:13.8, checkSeatAcrossSizes:true, restoreOriginal:true, brandClearance:true,
  imagePreview:process.env.RTRN_DRIVE_PREVIEW,
  uploads:[{label:'Drive-thru menu board photo 1',color:'#e12adc',rgb:[225,42,220]}],
});
