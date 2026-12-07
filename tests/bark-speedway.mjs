import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'bark-speedway',title:'Bark Speedway',asset:'bark-speedway.jpg',signPrefix:'bark-speedway-frame-',
  top:[24, 24],bottom:[[48.9, 51.1], [48.9, 51.1]],centers:[36.3, 62],minSeatWidth:14.8,
  checkSeatAcrossSizes:true,restoreOriginal:true,brandClearance:true,imagePreview:process.env.RTRN_BARK_PREVIEW,
  uploads:[{label:'Bark Speedway sign photo 1',color:'#e115cf',rgb:[225,21,207]}],
});
