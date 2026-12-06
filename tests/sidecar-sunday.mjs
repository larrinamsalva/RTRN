import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"sidecar-sunday",title:"Sidecar Sunday",asset:"sidecar-sunday.jpg",signPrefix:"sidecar-sunday-unused-",
 top:[4.6,23.2],bottom:[[21.2,23.7],[41.6,44.5]],centers:[32.6,65.85],checkSeatAcrossSizes:true,minSeatWidth:13.8,
 imagePreview:process.env.RTRN_SIDECAR_PREVIEW,uploads:[],
});
