import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";

const colors=[["#f015d0",240,21,208],["#14e510",20,229,16],["#e52b17",229,43,23],["#1847e9",24,71,233]];
await checkTwoSeatScene({
 id:"gothic-fireside",title:"Gothic Fireside",asset:"gothic-fireside.jpg",signPrefix:"gothic-fireside-frame-",
 top:41.7,bottom:[68.8,72.1],centers:[22,78.5],checkSeatAcrossSizes:true,
 imagePreview:process.env.RTRN_GOTHIC_PREVIEW,
 uploads:colors.map(([color,...rgb],i)=>({label:"Gothic wall photo "+(i+1),color,rgb})),
});
