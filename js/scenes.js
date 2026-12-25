/** Zooms through the current scene to the one with the given id. */
function goToScene(id) {
  const current = document.querySelector(".scene.is-active");
  const next = document.getElementById(id);

  current.classList.replace("is-active", "is-past");
  next.classList.add("is-active");

  // "inert" keeps the keyboard and screen readers out of hidden scenes
  current.inert = true;
  next.inert = false;
  next.querySelector("button")?.focus({ preventScroll: true });
}

/** Buttons with data-go-to="sceneId" lead to that scene. */
export function setUpScenes() {
  for (const button of document.querySelectorAll("[data-go-to]")) {
    button.addEventListener("click", () => goToScene(button.dataset.goTo));
  }
}
