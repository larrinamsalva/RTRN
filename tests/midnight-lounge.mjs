import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'midnight',title:'Midnight Lounge',asset:'midnight_lounge_cannabis_studio.png',signPrefix:'midnight-unconfigured-',
  seatIds:['cameraBox','rtrnSecondBox','rtrnSeatPlaceholder3','rtrnSeatPlaceholder4'],
  top:[34.5,28,28,34],bottom:[[72.8,74.3],[61.8,63.2],[61.8,63.2],[70.1,71.5]],
  centers:[16.25,35.25,64.75,82.75],minSeatWidth:14.8,checkSeatAcrossSizes:true,
  imagePreview:process.env.RTRN_MIDNIGHT_PREVIEW,uploads:[],
});
