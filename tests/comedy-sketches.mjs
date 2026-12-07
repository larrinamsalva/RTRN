import {checkTwoSeatScene} from './two-seat-photo-scene.mjs';
await checkTwoSeatScene({
  id:'petty-court',title:'Petty Court',asset:'petty-court.jpg',signPrefix:'petty-court-frame-',
  top:[15, 21.5],bottom:[[49.9, 52.1], [56.4, 58.6]],centers:[25.9, 75.1],minSeatWidth:18.8,
  checkSeatAcrossSizes:true,restoreOriginal:true,brandClearance:true,imagePreview:process.env.RTRN_PETTY_PREVIEW,
  uploads:[{label:'Court plaque photo 1',color:'#e115cf',rgb:[225,21,207]}],
});
await checkTwoSeatScene({
  id:'the-returns-desk',title:'The Returns Desk',asset:'the-returns-desk.jpg',signPrefix:'the-returns-desk-frame-',
  top:[25, 25],bottom:[[59.9, 62.1], [59.9, 62.1]],centers:[27.5, 72.4],minSeatWidth:18.3,
  checkSeatAcrossSizes:true,restoreOriginal:true,brandClearance:true,imagePreview:process.env.RTRN_RETURNS_PREVIEW,
  uploads:[{label:'Returns policy photo 1',color:'#e115cf',rgb:[225,21,207]}],
});
await checkTwoSeatScene({
  id:'worst-job-interview',title:'Worst Job Interview',asset:'worst-job-interview.jpg',signPrefix:'worst-job-interview-frame-',
  top:[17, 24],bottom:[[51.9, 54.1], [58.9, 61.1]],centers:[26, 77],minSeatWidth:18.3,
  checkSeatAcrossSizes:true,restoreOriginal:true,brandClearance:true,imagePreview:process.env.RTRN_INTERVIEW_PREVIEW,
  uploads:[{label:'Paw portrait photo 1',color:'#e115cf',rgb:[225,21,207]}],
});
