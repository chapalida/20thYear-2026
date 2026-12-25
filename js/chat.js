import { messages } from "./chat-messages.js";

function createElement(tag, className, properties) {
  return Object.assign(document.createElement(tag), { className, ...properties });
}

function createMessage({ from, side, text, sticker, alt }) {
  const message = createElement("div", `message message--${side}`);
  message.append(
    createElement("div", "message__name", { textContent: from }),
    sticker
      ? createElement("img", "message__sticker", { src: sticker, alt })
      : createElement("div", "message__bubble", { textContent: text }),
  );
  return message;
}

/**
 * Shows the conversation one message at a time: the first when the popup is
 * opened, the next on every click in the popup. Shown messages stay.
 */
export function setUpChat(popup) {
  const body = popup.querySelector(".chat__body");
  const continueButton = popup.querySelector(".chat__continue");
  const openButton = document.querySelector(`[data-opens="${popup.id}"]`);
  let shown = 0;

  function showNextMessage() {
    if (shown >= messages.length) return;
    body.append(createMessage(messages[shown]));
    body.scrollTop = body.scrollHeight;
    shown += 1;
    if (shown === messages.length) continueButton.textContent = "Reach the end";
  }

  openButton.addEventListener("click", () => {
    if (shown === 0) showNextMessage();
  });

  popup.addEventListener("click", (event) => {
    if (!event.target.closest(".popup__close")) showNextMessage();
  });
}
