import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"offroad-ridge-jump",title:"Off-Road Ridge Jump",asset:"offroad-ridge-jump.jpg",signPrefix:"offroad-ridge-jump-frame-",
 top:15.45,bottom:[32.75,34.9],centers:[37.5,62.6],checkSeatAcrossSizes:true,minSeatWidth:14.5,brandClearance:true,
 imagePreview:process.env.RTRN_OFFROAD_PREVIEW,uploads:[
  {label:"No Trespassing sign photo 1",color:"#f015d0",rgb:[240,21,208]},
  {label:"No Trespassing sign photo 2",color:"#14e510",rgb:[20,229,16]}
 ],
});
