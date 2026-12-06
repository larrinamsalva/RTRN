import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"high-noon-saloon",title:"High Noon Saloon",asset:"high-noon-saloon.jpg",signPrefix:"high-noon-saloon-unused-",
 top:38.6,bottom:[65.5,68],centers:[27.1,73.4],checkSeatAcrossSizes:true,minSeatWidth:20.8,
 imagePreview:process.env.RTRN_SALOON_PREVIEW,uploads:[],
});
