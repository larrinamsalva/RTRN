import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'thunderstorm-diner',title:'Thunderstorm Diner',asset:'thunderstorm-diner.jpg',signPrefix:'thunderstorm-diner-frame-',
  top:[37, 37],bottom:[[63.9, 66.1], [63.9, 66.1]],centers:[23.5, 76],minSeatWidth:19.8,
  checkSeatAcrossSizes:true,restoreOriginal:true,brandClearance:true,imagePreview:process.env.RTRN_STORM_PREVIEW,
  uploads:[{label:'Rain picture photo 1',color:'#e115cf',rgb:[225,21,207]}],
});
await checkTwoSeatScene({
  id:'northern-lights-campfire',title:'Northern Lights Campfire',asset:'northern-lights-campfire.jpg',signPrefix:'northern-lights-campfire-frame-',
  top:[34, 34],bottom:[[58.9, 61.1], [58.9, 61.1]],centers:[22, 77],minSeatWidth:18.8,
  checkSeatAcrossSizes:true,restoreOriginal:true,brandClearance:true,imagePreview:process.env.RTRN_AURORA_PREVIEW,
  uploads:[{label:'Trail sign photo 1',color:'#e115cf',rgb:[225,21,207]}],
});
