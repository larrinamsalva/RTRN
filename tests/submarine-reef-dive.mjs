import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"submarine-reef-dive",title:"Submarine Reef Dive",asset:"submarine-reef-dive.jpg",signPrefix:"submarine-reef-dive-unused-",
 top:40.05,bottom:[69,71],centers:[26.5,72.7],checkSeatAcrossSizes:true,minSeatWidth:20.3,
 imagePreview:process.env.RTRN_SUB_PREVIEW,uploads:[],
});
