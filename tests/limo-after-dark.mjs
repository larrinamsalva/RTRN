import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"limo-after-dark",title:"Limo After Dark",asset:"limo-after-dark.jpg",signPrefix:"limo-after-dark-unused-",
 top:40.1,bottom:[67,70.9],centers:[28.3,71.7],checkSeatAcrossSizes:true,minSeatWidth:18.8,
 imagePreview:process.env.RTRN_LIMO_PREVIEW,uploads:[],
});
