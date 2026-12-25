/**
 * Loads the Drive player as soon as the page itself is ready, so that it is
 * waiting when the popup opens. Until then the popup shows a gray placeholder.
 */
export function setUpVideo(popup) {
  const frame = popup.querySelector(".popup__video");

  // A new player each time, because swapping the address of the old one would
  // add steps to the browser's Back button
  function loadPlayer() {
    const oldPlayer = frame.querySelector("iframe");
    const player = oldPlayer.cloneNode();
    frame.classList.remove("is-loaded");
    player.addEventListener("load", () => frame.classList.add("is-loaded"));
    player.src = player.dataset.src;
    oldPlayer.replaceWith(player);
  }

  if (document.readyState === "complete") loadPlayer();
  else window.addEventListener("load", loadPlayer);

  // Replacing the player is the only way to stop an embedded Drive video
  popup.addEventListener("close", loadPlayer);
}
