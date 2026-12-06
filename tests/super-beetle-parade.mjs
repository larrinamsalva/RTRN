import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"super-beetle-parade",title:"Super Beetle Parade",asset:"super-beetle-parade.jpg",signPrefix:"super-beetle-parade-unused-",
 top:13.3,bottom:[30,32.5],centers:[40.05,59.05],checkSeatAcrossSizes:true,minSeatWidth:14.8,
 imagePreview:process.env.RTRN_BEETLE_PREVIEW,uploads:[],
});
