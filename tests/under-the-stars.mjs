import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'stars',title:'Under the Stars',asset:'moonlit_purple_gold_garden_lounge.png',signPrefix:'stars-unconfigured-',
  seatIds:['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4'],
  top:[35,33.5,33.5,35],bottom:[[62.8,64.3],[55.2,56.8],[55.2,56.8],[62.8,64.3]],
  centers:[14.5,36.75,63.45,86.5],minSeatWidth:11.6,checkSeatAcrossSizes:true,
  imagePreview:process.env.RTRN_STARS_PREVIEW,uploads:[],
});
