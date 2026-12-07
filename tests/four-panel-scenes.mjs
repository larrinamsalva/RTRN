import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";

const seatIds=["cameraBox","rtrnSecondBox","rtrnSeatPlaceholder3","rtrnSeatPlaceholder4"];
const colors=[["#f015d0",240,21,208],["#14e510",20,229,16],["#e52b17",229,43,23],["#1847e9",24,71,233]];
const specs=[
 {id:"rainy-record-loft",title:"Rainy Record Loft",label:"Loft wall",top:43.6,bottom:[63,65.5],centers:[24.375,41.75,59.125,76.375],brandClearance:true,imagePreview:process.env.RTRN_RECORD_LOFT_PREVIEW},
 {id:"midnight-crystal-lounge",title:"Midnight Crystal Lounge",label:"Crystal wall",top:41.2,bottom:[60.5,63],centers:[26,42.125,58.125,74.125],imagePreview:process.env.RTRN_CRYSTAL_PREVIEW},
 {id:"green-room-lounge",title:"Green Room Lounge",label:"Green Room wall",top:32.25,bottom:[62.8,64.4],minSeatWidth:16.3,centers:[15.375,38,62,84.5],tableClearance:17,imagePreview:process.env.RTRN_GREEN_ROOM_PREVIEW},
 {id:"recognition-comedy-stage",title:"Roads to Recognition Comedy Stage",label:"Comedy wall",top:29.1,bottom:[49,50.3],minSeatWidth:18.8,maxPhotoWidth:13,centers:[17.5,38.625,61.375,82.25],imagePreview:process.env.RTRN_COMEDY_PANEL_PREVIEW},
 {id:"secret-library",title:"The Secret Library",label:"Library",top:43.7,bottom:[62.5,66],centers:[16.25,38.5,61.125,83.75],imagePreview:process.env.RTRN_LIBRARY_PREVIEW},
 {id:"rose-courtyard",title:"Rose Courtyard",label:"Courtyard",top:47.7,bottom:[69,73],centers:[14,37.5,62.8,86.5],imagePreview:process.env.RTRN_COURTYARD_PREVIEW}
];
for(const spec of specs){
 if(process.env.RTRN_FOUR_PANEL_SCENE&&process.env.RTRN_FOUR_PANEL_SCENE!==spec.id)continue;
 await checkTwoSeatScene({
  ...spec,asset:spec.id+".jpg",signPrefix:spec.id+"-frame-",seatIds,checkSeatAcrossSizes:true,tableClearance:spec.tableClearance??25,
  uploads:colors.map(([color,...rgb],i)=>({label:spec.label+" photo "+(i+1),color,rgb})),
 });
}
