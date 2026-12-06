import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"clown-car-fire-ring",title:"Clown Car Fire Ring",asset:"clown-car-fire-ring.jpg",signPrefix:"clown-car-unused-",
 top:25.35,bottom:[41,43.5],centers:[43.15,57.15],checkSeatAcrossSizes:true,minSeatWidth:13.25,
 imagePreview:process.env.RTRN_CLOWN_PREVIEW,uploads:[],
});
await checkTwoSeatScene({
 id:"rubber-duck-car-wash",title:"Rubber Duck Car Wash",asset:"rubber-duck-car-wash.jpg",signPrefix:"duck-car-unused-",
 top:25.6,bottom:[46.5,49.5],centers:[39.2,61],checkSeatAcrossSizes:true,minSeatWidth:18.8,
 imagePreview:process.env.RTRN_DUCK_PREVIEW,uploads:[],
});
