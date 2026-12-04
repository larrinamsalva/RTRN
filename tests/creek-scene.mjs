import { checkTwoSeatScene } from "./two-seat-photo-scene.mjs";
await checkTwoSeatScene({
  id:"creek", title:"Creekside Conversation", asset:"creekside-conversation.jpg",
  signPrefix:"creek-sign-", signName:"creek trail sign",
  top:34.5, bottom:[65,69], centers:[23.6,75.3],
});
