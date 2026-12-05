import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
  id:"castle-after-dark", title:"Castle After Dark", asset:"castle-after-dark.jpg",
  signPrefix:"castle-frame-",
  uploads:[
    ["#f015d0",240,21,208],["#14e510",20,229,16],["#e52b17",229,43,23],["#1847e9",24,71,233],
  ].map(([color,...rgb],i)=>({label:i===3?"Castle family photo":"Castle recognition photo "+(i+1),color,rgb})),
  top:42.5, bottom:[69.5,73.5], centers:[20,79.75],
  checkSeatAcrossSizes:true,
  imagePreview:process.env.RTRN_CASTLE_PREVIEW,
});
