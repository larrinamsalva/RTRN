import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"abandoned-house",title:"Abandoned House",asset:"abandoned-house.jpg",signPrefix:"abandoned-house-frame-",
 top:41.1,bottom:[68,70.5],centers:[34.3,65],checkSeatAcrossSizes:true,minSeatWidth:18.8,brandClearance:true,
 imagePreview:process.env.RTRN_ABANDONED_PREVIEW,uploads:[
  {label:"No Trespassing sign photo 1",color:"#f015d0",rgb:[240,21,208]},
 ],
});
