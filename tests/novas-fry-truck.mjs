import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'novas-fry-truck',title:'Nova’s Fry Truck',asset:'novas-fry-truck.jpg',
  signPrefix:'novas-fry-truck-frame-', top:45.5,bottom:[71.35,72.85],centers:[56.75,84.25],
  minSeatWidth:14.3,checkSeatAcrossSizes:true,imagePreview:process.env.RTRN_FRY_PREVIEW,
  uploads:[],
});
