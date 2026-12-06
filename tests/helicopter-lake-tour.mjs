import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"helicopter-lake-tour",title:"Helicopter Lake Tour",asset:"helicopter-lake-tour.jpg",signPrefix:"helicopter-lake-tour-unused-",
 top:38.7,bottom:[60.3,62.8],centers:[40.85,59.75],checkSeatAcrossSizes:true,minSeatWidth:15.3,
 imagePreview:process.env.RTRN_HELI_PREVIEW,uploads:[],
});
