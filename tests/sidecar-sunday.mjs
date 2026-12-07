import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"sidecar-sunday",title:"Sidecar Sunday",asset:"sidecar-sunday.jpg",signPrefix:"sidecar-sunday-unused-",
 top:[4.6,17.1],bottom:[[27.8,29.0],[42.8,44.1]],centers:[32.6,65.85],checkSeatAcrossSizes:true,minSeatWidth:13.8,
 imagePreview:process.env.RTRN_SIDECAR_PREVIEW,uploads:[],
});
