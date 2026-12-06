import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'twilight-taco-stand',title:'Twilight Taco Stand',asset:'twilight-taco-stand.jpg',signPrefix:'twilight-taco-stand-frame-',
  top:[36, 36],bottom:[[61.9, 64.1], [61.9, 64.1]],centers:[29, 73.5],minSeatWidth:19.8,
  checkSeatAcrossSizes:true,restoreOriginal:true,brandClearance:true,imagePreview:process.env.RTRN_TACO_PREVIEW,
  uploads:[{label:'Taco menu photo 1',color:'#e115cf',rgb:[225,21,207]}],
});
await checkTwoSeatScene({
  id:'retro-ice-cream-parlor',title:'Retro Ice Cream Parlor',asset:'retro-ice-cream-parlor.jpg',signPrefix:'retro-ice-cream-parlor-frame-',
  top:[35, 35],bottom:[[60.9, 63.1], [60.9, 63.1]],centers:[28.5, 71],minSeatWidth:18.8,
  checkSeatAcrossSizes:true,restoreOriginal:true,brandClearance:true,imagePreview:process.env.RTRN_ICE_PREVIEW,
  uploads:[{label:'Sundae specials photo 1',color:'#e115cf',rgb:[225,21,207]}],
});
