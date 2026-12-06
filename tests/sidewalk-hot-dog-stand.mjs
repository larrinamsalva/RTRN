import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'sidewalk-hot-dog-stand',title:'Sidewalk Hot Dog Stand',asset:'sidewalk-hot-dog-stand.jpg',signPrefix:'sidewalk-hot-dog-stand-frame-',
  top:[25.8,32.7],bottom:[[48.9,50.1],[57.6,58.9]],centers:[29.8,80.5],minSeatWidth:13.4,
  checkSeatAcrossSizes:true,restoreOriginal:true,brandClearance:true,imagePreview:process.env.RTRN_HOT_DOG_STAND_PREVIEW,
  uploads:[{label:'Hot dog menu photo 1',color:'#e115cf',rgb:[225,21,207]}],
});
