import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"summer-fishing-lake",title:"Summer Fishing Lake",asset:"summer-fishing-lake.jpg",signPrefix:"summer-fishing-lake-frame-",
 top:30.7,bottom:[58,62],centers:[30.6,66.35],checkSeatAcrossSizes:true,brandClearance:true,
 imagePreview:process.env.RTRN_FISHING_LAKE_PREVIEW,
 uploads:[
  {label:"No Fishing sign photo 1",color:"#f015d0",rgb:[240,21,208]},
  {label:"No Fishing sign photo 2",color:"#14e510",rgb:[20,229,16]}
 ],
});
