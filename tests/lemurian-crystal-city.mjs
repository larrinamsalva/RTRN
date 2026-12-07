import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
  id:"lemurian-crystal-city",title:"Lemurian Crystal City",
  asset:"lemurian-crystal-city.jpg",signPrefix:"lemurian-crystal-city-frame-",
  top:33.4,bottom:[69.8,72.0],centers:[24.0,76.6],checkSeatAcrossSizes:true,
  imagePreview:process.env.RTRN_CITY_PREVIEW,
  uploads:[{label:"City crystal frame photo 1",color:"#de33e0",rgb:[222,51,224]}],
});
