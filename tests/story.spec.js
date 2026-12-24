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

async function goToPhone(page) {
  await page.locator("#toScene2").click();
  await page.locator("#toScene3").click();
}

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

  await page.locator("#chatBody").focus();
  for (let i = 2; i < messages.length; i++) await page.keyboard.press("Enter");
  await expect(shown).toHaveCount(messages.length);
  await expect(shown.last()).toBeInViewport({ ratio: 0.9 });

  await page.keyboard.press("Escape");
  await page.locator("#openMail").click();
  await expect(shown).toHaveCount(messages.length);
});
