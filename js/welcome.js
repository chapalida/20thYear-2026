const TIP_TEXT = "Yes, find out more hidden messages!";
const TIP_DURATION = 3000;

/** Opens the introduction and lets people try out the example button. */
export function setUpWelcome(popup) {
  const tip = document.getElementById("exampleTip");
  let timer;

  document.getElementById("exampleButton").addEventListener("click", () => {
    clearTimeout(timer);
    tip.textContent = TIP_TEXT;
    timer = setTimeout(() => (tip.textContent = ""), TIP_DURATION);
  });

  popup.showModal();
}
