import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"pizza-arcade-ball-pit",title:"Pizza Arcade Ball Pit",asset:"pizza-arcade-ball-pit.jpg",signPrefix:"pizza-arcade-ball-pit-unused-",
 top:48,bottom:[73.8,76.1],centers:[27,73],checkSeatAcrossSizes:true,minSeatWidth:23.3,
 imagePreview:process.env.RTRN_PIT_PREVIEW,uploads:[],
});
