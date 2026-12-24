import { expect, test } from "@playwright/test";
import { messages } from "../js/chat-messages.js";

let problems;

test.beforeEach(async ({ page }) => {
  problems = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  // The tests should not depend on Google Drive
  await page.route("https://drive.google.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "video" }),
  );
  await page.goto("/");
});

test.afterEach(() => {
  expect(problems, "missing files or script errors").toEqual([]);
});

async function closeWelcome(page) {
  const popup = page.locator("#popupWelcome");
  await popup.getByRole("button", { name: "Close" }).click();
  await expect(popup).toBeHidden();
}

async function goToPhone(page) {
  await closeWelcome(page);
  await page.locator("#toScene2").click();
  await page.locator("#toScene3").click();
}

test("the welcome popup opens by itself and its example button shows a tip", async ({ page }) => {
  const popup = page.locator("#popupWelcome");
  const tip = page.locator("#exampleTip");
  await expect(popup).toBeVisible();
  await expect(tip).toBeHidden();

  await page.locator("#exampleButton").click();
  await expect(tip).toHaveText("yes, find out more hidden message!");
  await expect(tip).toBeInViewport({ ratio: 1 });
  await page.waitForTimeout(2000);
  await expect(tip).toBeVisible();
  await expect(tip).toBeHidden({ timeout: 1500 });

  await closeWelcome(page);
});

test("the story can be followed from the first scene to the last", async ({ page }) => {
  await goToPhone(page);
  const home = page.locator("#toScene4");

  for (const name of ["Video", "Picture", "Mail"]) {
    await expect(home).toBeHidden();
    const popup = page.locator(`#popup${name}`);
    await page.locator(`#open${name}`).click();
    await expect(popup).toBeVisible();
    await popup.getByRole("button", { name: "Close" }).click();
    await expect(popup).toBeHidden();
  }

  await home.click();
  await expect(page.locator("#scene4")).toHaveClass(/is-active/);

  // The heading sits in the middle of the screen, whatever its shape
  const box = await page.getByRole("heading", { level: 1 }).boundingBox();
  const { width, height } = page.viewportSize();
  expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThan(2);
  expect(Math.abs(box.y + box.height / 2 - height / 2)).toBeLessThan(2);
});

test("closing the video popup stops the video", async ({ page }) => {
  await goToPhone(page);
  const player = page.locator("#popupVideo iframe");
  await expect(player).not.toHaveAttribute("src");

  await page.locator("#openVideo").click();
  await expect(player).toHaveAttribute("src", /drive\.google\.com/);

  await page.keyboard.press("Escape");
  await expect(player).not.toHaveAttribute("src");
});

test("the chat shows every message and keeps them after closing", async ({ page }) => {
  await goToPhone(page);
  await page.locator("#openMail").click();
  const shown = page.locator(".message");
  await expect(shown).toHaveCount(1);

  await page.locator(".chat__header").click();
  await expect(shown).toHaveCount(2);

  const continueButton = page.locator(".chat__continue");
  await expect(continueButton).toHaveText("click to continue");
  await continueButton.focus();
  for (let i = 2; i < messages.length; i++) await page.keyboard.press("Enter");
  await expect(continueButton).toHaveText("reach the end");
  await expect(shown).toHaveCount(messages.length);
  await expect(shown.last()).toBeInViewport({ ratio: 0.9 });

  await page.keyboard.press("Escape");
  await page.locator("#openMail").click();
  await expect(shown).toHaveCount(messages.length);
});
