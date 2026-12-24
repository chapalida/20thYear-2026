# 20thYear-2026

A small interactive story for our 20th anniversary, with hand-drawn scenes, a video, a picture and
a chat. It is a plain HTML, CSS and JavaScript page with no build step.

**Live site:** https://chapalida.github.io/20thYear-2026/

![The first scene: a warm window seen from outside](assets/images/scene1/background.webp)

## How it works

1. Read the welcome popup and close it with the X.
1. Click the glowing circle to look through the window, then the phone on the table.
1. Open the video, the picture and the messages on the phone. In the messages, click to continue.
1. Once all three have been opened, the home button lights up and leads to the last scene.

## Run it on your computer

You need [Node.js](https://nodejs.org/) 22 or newer.

```sh
npm install
npm start
```

Then open http://localhost:8080. Opening `index.html` by double-clicking does not work, because
browsers only load JavaScript modules from a server. The Live Server extension in VS Code works too.

## Where things are

| Path                               | What it is                                                   |
| ---------------------------------- | ------------------------------------------------------------ |
| `index.html`                       | The four scenes and the popups                               |
| `css/base.css`                     | Reset, shared values and shared animations                   |
| `css/scenes.css`                   | Scenes, image layers and the round buttons                   |
| `css/popups.css`, `chat.css`       | The popups and the conversation                              |
| `js/main.js`                       | Starts everything                                            |
| `js/scenes.js`, `popups.js`        | Zooming between scenes, opening and closing popups           |
| `js/video.js`                      | Loads the video player and stops it on closing               |
| `js/chat.js`                       | Shows the conversation one message at a time                 |
| `css/welcome.css`, `js/welcome.js` | The introduction that opens with the page                    |
| `js/chat-messages.js`              | **The text of the conversation**                             |
| `assets/images/`                   | Artwork, as WebP. Scenes are 2560 × 1440, stickers 600 × 600 |
| `assets/fonts/`                    | Caveat, the handwriting font of the headings                 |
| `tests/`                           | Browser tests that click through the whole story             |

## Common changes

- **Chat text or stickers:** edit the list in `js/chat-messages.js`.
- **Welcome text:** edit the welcome popup in `index.html`. The tip is in `js/welcome.js`.
- **The video:** change `data-src` in the video popup in `index.html`. The file has to be shared as
  "Anyone with the link" on Google Drive.
- **Where a round button sits:** change `--x`, `--y` and `--size` of its `hotspot--…` class in
  `css/scenes.css`.
- **New artwork:** export it as WebP. The original PNG files are in the Git history before the move
  to `assets/`.

## Checks

```sh
npm run format                    # tidy up the code style
npm run lint                      # check code style and common mistakes
npx playwright install chromium   # once, before the first test run
npm test                          # click through the story on desktop and phone sizes
```

GitHub runs the same checks on every pull request and every push to `main`.
