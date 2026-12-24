/**
 * Buttons with data-opens="popupId" open that popup. The popups are <dialog>
 * elements, so the browser handles the Escape key and keyboard focus.
 *
 * @param {{ onAllSeen: () => void }} options onAllSeen runs when a popup closes
 *   and every popup has been opened at least once.
 */
export function setUpPopups({ onAllSeen }) {
  const popups = document.querySelectorAll(".popup");
  const seen = new Set();

  for (const button of document.querySelectorAll("[data-opens]")) {
    button.addEventListener("click", () => {
      const popup = document.getElementById(button.dataset.opens);
      const player = popup.querySelector("iframe");
      if (player) player.src = player.dataset.src;
      popup.showModal();
      seen.add(popup.id);
    });
  }

  for (const popup of popups) {
    popup.querySelector(".popup__close").addEventListener("click", () => popup.close());

    popup.addEventListener("close", () => {
      // Unloading the player is the only way to stop an embedded Drive video
      popup.querySelector("iframe")?.removeAttribute("src");
      if (seen.size === popups.length) onAllSeen();
    });
  }
}
