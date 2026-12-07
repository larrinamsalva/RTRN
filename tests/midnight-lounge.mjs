import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'midnight',title:'Midnight Lounge',asset:'midnight_lounge_cannabis_studio.png',signPrefix:'midnight-unconfigured-',
  seatIds:['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4'],
  top:[38,32,32,37.5],bottom:[[68.5,70.4],[58.9,60.6],[58.9,60.6],[66.2,68]],
  centers:[14.5,32.6,66.1,84.5],minSeatWidth:14.8,checkSeatAcrossSizes:true,
  imagePreview:process.env.RTRN_MIDNIGHT_PREVIEW,uploads:[],
});
