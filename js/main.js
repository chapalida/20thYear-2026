import { setUpChat } from "./chat.js";
import { setUpPopups } from "./popups.js";
import { setUpScenes } from "./scenes.js";
import { setUpVideo } from "./video.js";
import { setUpWelcome } from "./welcome.js";

const homeButton = document.getElementById("toScene4");

setUpScenes();
setUpChat(document.getElementById("popupMail"));
setUpPopups({
  // The way to the last scene appears once everything on the phone was opened
  onAllSeen: () => homeButton.classList.add("is-visible"),
});
setUpVideo(document.getElementById("popupVideo"));
setUpWelcome(document.getElementById("popupWelcome"));
