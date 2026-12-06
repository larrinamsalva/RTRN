import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
 id:"grocery-checkout",title:"Grocery Checkout",asset:"grocery-checkout.jpg",signPrefix:"grocery-checkout-unused-",
 top:37.6,bottom:[59.9,61.6],centers:[30.5,66.8],checkSeatAcrossSizes:true,minSeatWidth:19.8,
 imagePreview:process.env.RTRN_GROCERY_PREVIEW,uploads:[],
});
