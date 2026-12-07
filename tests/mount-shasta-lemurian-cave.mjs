import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
  id:"mount-shasta-lemurian-cave",title:"Mount Shasta Lemurian Cave",
  asset:"mount-shasta-lemurian-cave.jpg",signPrefix:"mount-shasta-lemurian-cave-frame-",
  top:27.9,bottom:[64.5,66.5],centers:[25.5,75.8],checkSeatAcrossSizes:true,
  imagePreview:process.env.RTRN_SHASTA_PREVIEW,
  uploads:[{label:"Crystal frame photo 1",color:"#e51fd0",rgb:[229,31,208]}],
});
