import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
  id:"spaceship-cockpit", title:"Spaceship Cockpit", asset:"spaceship-cockpit.jpg",
  signPrefix:"spaceship-panel-",
  uploads:[
    ["#f015d0",240,21,208],["#14e510",20,229,16],["#e52b17",229,43,23],
    ["#1847e9",24,71,233],["#f3d924",243,217,36],
  ].map(([color,...rgb],i)=>({label:"Spaceship photo "+(i+1),color,rgb})),
  top:46.2, bottom:[73,77], centers:[20,79.75],
  checkSeatAcrossSizes:true,
  imagePreview:process.env.RTRN_SPACESHIP_PREVIEW,
});
