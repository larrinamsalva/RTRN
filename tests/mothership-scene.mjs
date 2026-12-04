import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
  id:"mothership-sidewalk", title:"Mothership Sidewalk", asset:"mothership-sidewalk.jpg",
  signPrefix:"mothership-sign-", signName:"comedy wall sign",
  top:48.2, bottom:[75,79], centers:[22.15,78.15],
  checkSeatAcrossSizes:true,
  imagePreview:process.env.RTRN_MOTHERSHIP_PREVIEW,
});
