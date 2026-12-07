import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
  id:"friday-night-sports-booth",title:"Friday Night Sports Booth",
  asset:"friday-night-sports-booth.jpg",signPrefix:"friday-night-sports-booth-frame-",
  top:31.8,bottom:[62.4,64.2],centers:[26.55,73.7],checkSeatAcrossSizes:true,
  imagePreview:process.env.RTRN_SPORTS_PREVIEW,
  uploads:[{label:"Replay screen photo 1",color:"#db20b9",rgb:[219,32,185]}],
});
