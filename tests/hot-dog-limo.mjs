import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"hot-dog-limo",title:"Hot Dog Limo",asset:"hot-dog-limo.jpg",signPrefix:"hot-dog-limo-unused-",
 top:[33.4,36.65],bottom:[[43.2,44.4],[46.35,47.55]],centers:[32.575,42.495],checkSeatAcrossSizes:true,minSeatWidth:9.05,
 imagePreview:process.env.RTRN_HOTDOG_PREVIEW,uploads:[],
});
