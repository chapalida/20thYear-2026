/**
 * Buttons with data-opens="popupId" open that popup. The popups are <dialog>
 * elements, so the browser handles the Escape key and keyboard focus.
 *
 * @param {{ onAllSeen: () => void }} options onAllSeen runs when a popup closes
 *   and every popup that has such a button has been opened at least once.
 */
export function setUpPopups({ onAllSeen }) {
  const openButtons = document.querySelectorAll("[data-opens]");
  const seen = new Set();

  for (const button of openButtons) {
    button.addEventListener("click", () => {
      const popup = document.getElementById(button.dataset.opens);
      popup.showModal();
      seen.add(popup.id);
    });
  }

  for (const popup of document.querySelectorAll(".popup")) {
    popup.querySelector(".popup__close").addEventListener("click", () => popup.close());

    popup.addEventListener("close", () => {
      if (seen.size === openButtons.length) onAllSeen();
    });
  }
}
