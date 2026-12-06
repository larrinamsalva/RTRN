import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"retro-burger-counter",title:"Retro Burger Counter",asset:"retro-burger-counter.jpg",signPrefix:"retro-burger-counter-frame-",
 top:45.15,bottom:[64.1,65.1],centers:[30.55,69.7],checkSeatAcrossSizes:true,minSeatWidth:21.3,
 imagePreview:process.env.RTRN_BURGER_PREVIEW,brandClearance:true,restoreOriginal:true,uploads:[
  {label:"Menu screen photo 1",color:"#f015d0",rgb:[240,21,208]},
  {label:"Menu screen photo 2",color:"#14e510",rgb:[20,229,16]},
 ],
});
