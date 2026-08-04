// Mobile crash reproduction test for Wayward.
// Usage: node mobile-test.mjs <url>
import { chromium, devices } from "playwright";

const URL = process.argv[2] || "https://wayward-tau.vercel.app";
const iphone = devices["iPhone 13"];

const errors = [];
let crashed = false;

const browser = await chromium.launch();
const ctx = await browser.newContext({ ...iphone });
const page = await ctx.newPage();

page.on("pageerror", (e) => errors.push(`PAGEERROR: ${e.message}`));
page.on("crash", () => {
  crashed = true;
  errors.push("PAGE CRASHED (renderer died)");
});
page.on("console", (m) => {
  if (m.type() === "error") errors.push(`CONSOLE: ${m.text().slice(0, 300)}`);
});

// Responsiveness probe: if the main thread is hogged, this evaluate times out.
async function probe(label) {
  const t0 = Date.now();
  try {
    await page.evaluate(() => new Promise((r) => setTimeout(r, 50)), {
      timeout: 5000,
    });
    const dt = Date.now() - t0;
    console.log(`  probe ${label}: responsive (${dt}ms)${dt > 1500 ? "  <-- SLOW" : ""}`);
    return true;
  } catch {
    console.log(`  probe ${label}: *** UNRESPONSIVE / HUNG ***`);
    return false;
  }
}

console.log(`Testing ${URL} as iPhone 13…`);
await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 30000 });
await page.waitForTimeout(2500);
await probe("after load");

// 1. Click first few stop cards in the list tab (meta-row button expands a card)
const cards = page.locator("aside button.flex-wrap");
const n = await cards.count();
console.log(`stop cards found: ${n}`);
for (const i of [0, 1, 2]) {
  if (crashed) break;
  console.log(`clicking stop card ${i}…`);
  try {
    await cards.nth(i).click({ timeout: 5000 });
  } catch (e) {
    errors.push(`CLICK FAIL card ${i}: ${String(e).slice(0, 200)}`);
  }
  await page.waitForTimeout(1500);
  if (!(await probe(`after card ${i}`))) break;
}

// 2. Switch to Map tab, wait for it to appear, click a pin
if (!crashed) {
  console.log("switching to Map tab…");
  try {
    await page.getByRole("button", { name: /Map/ }).click({ timeout: 5000 });
    await page.waitForTimeout(2500);
    await probe("after map tab");
    const pins = page.locator(".wayward-pin");
    console.log(`pins visible: ${await pins.count()}`);
    if ((await pins.count()) > 3) {
      console.log("clicking a pin…");
      await pins.nth(3).click({ timeout: 5000, force: true });
      await page.waitForTimeout(2000);
      await probe("after pin click");
    }
  } catch (e) {
    errors.push(`MAP TAB FAIL: ${String(e).slice(0, 200)}`);
  }
}

// 3. Back to list, click a stop while map hidden (flyTo-on-hidden suspect)
if (!crashed) {
  console.log("back to Stops tab, clicking another destination…");
  try {
    await page.getByRole("button", { name: /Stops/ }).click({ timeout: 5000 });
    await page.waitForTimeout(800);
    await cards.nth(5).click({ timeout: 5000 });
    await page.waitForTimeout(2000);
    await probe("after hidden-map select");
    // switch to map with a selection active
    await page.getByRole("button", { name: /Map/ }).click({ timeout: 5000 });
    await page.waitForTimeout(2500);
    await probe("after reveal with selection");
  } catch (e) {
    errors.push(`STEP3 FAIL: ${String(e).slice(0, 200)}`);
  }
}

console.log("\n===== RESULT =====");
console.log(crashed ? "CRASHED" : "no renderer crash");
if (errors.length) {
  console.log(`${errors.length} error(s):`);
  [...new Set(errors)].slice(0, 20).forEach((e) => console.log(" -", e));
} else {
  console.log("no page errors captured");
}
await browser.close();
