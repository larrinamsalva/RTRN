import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"snowy-cabin-porch",title:"Snowy Cabin Porch",asset:"snowy-cabin-porch.jpg",signPrefix:"snowy-cabin-porch-frame-",
 top:39.4,bottom:[66.5,70.5],centers:[25.875,75.875],checkSeatAcrossSizes:true,
 imagePreview:process.env.RTRN_SNOW_PORCH_PREVIEW,
 uploads:[
  {label:"Porch wall photo 1",color:"#f015d0",rgb:[240,21,208]},
  {label:"Porch wall photo 2",color:"#14e510",rgb:[20,229,16]}
 ],
});
