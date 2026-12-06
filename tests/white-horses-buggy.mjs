import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"white-horses-buggy",title:"White Horses & Buggy",asset:"white-horses-buggy.jpg",signPrefix:"white-horses-buggy-unused-",
 top:18.75,bottom:[40,43],centers:[67.25,85.7],checkSeatAcrossSizes:true,minSeatWidth:14.8,
 imagePreview:process.env.RTRN_BUGGY_PREVIEW,uploads:[],
});
