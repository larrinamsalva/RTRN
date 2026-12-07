import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'turn-four-speedway',title:'Turn Four Speedway',asset:'turn-four-speedway.jpg',signPrefix:'turn-four-speedway-frame-',
  top:[25, 25],bottom:[[61.4, 63.6], [61.4, 63.6]],centers:[33, 66.4],minSeatWidth:15.8,
  checkSeatAcrossSizes:true,restoreOriginal:true,brandClearance:true,imagePreview:process.env.RTRN_RACE_PREVIEW,
  uploads:[{label:'Speedway sign photo 1',color:'#e115cf',rgb:[225,21,207]}],
});
