// Run with Playwright and Chromium installed: node tests/wand.cjs
// To use an installed Edge browser: node tests/wand.cjs msedge
const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

async function test() {
  const browser = await chromium.launch({ channel: process.argv[2] });
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 1360, height: 840 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(pathToFileURL(path.resolve(__dirname, "../index.html")).href);

    // All four alignments relative to the old 2:1 sampling grid, then a real opening.
    const boxes = [[800, 1100], [2497, 1100], [800, 2481], [2497, 2481], [800, 1800]];
    const source = await page.evaluate(boxes => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 4096;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, 4096, 4096);
      boxes.forEach(([x, y], i) => {
        ctx.fillStyle = "black";
        ctx.fillRect(x, y, 600, 421);
        ctx.fillStyle = "white";
        ctx.fillRect(x + 20, y + 20, 560, 381);
        ctx.fillRect(x + 150, y + (i === 4 ? 0 : 1), 150, 20);
        ctx.fillRect(x + 350, y + 400, 150, 20);
      });
      return canvas.toDataURL().split(",")[1];
    }, boxes);
    await page.setInputFiles("#files", {
      name: "thin-outlines.png", mimeType: "image/png", buffer: Buffer.from(source, "base64")
    });
    await page.click("#open-wand");
    assert.ok(await page.isChecked("#wand-connected"));
    assert.equal(await page.inputValue("#wand-tolerance"), "18");
    const stage = await page.locator("#stage").boundingBox();
    await page.mouse.click(stage.x + stage.width / 2, stage.y + stage.height / 2);
    await page.click("#wand-apply");

    for (const [side, button] of [[4096, "#export"], [8192, "#export-full"]]) {
      await page.selectOption("#export-size", String(side));
      const [download] = await Promise.all([
        page.waitForEvent("download", { timeout: 60000 }), page.click(button)
      ]);
      const png = await readFile(await download.path());
      const result = await page.evaluate(async ({ data, boxes }) => {
        const image = new Image();
        image.src = "data:image/png;base64," + data;
        await image.decode();
        const scale = image.width / 4096;
        const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
        function alpha(x, y) {
          ctx.clearRect(0, 0, 1, 1);
          ctx.drawImage(image, x * scale, y * scale, 1, 1, 0, 0, 1, 1);
          return ctx.getImageData(0, 0, 1, 1).data[3];
        }
        return {
          size: [image.width, image.height], outside: alpha(2048, 2048),
          inside: boxes.map(([x, y]) => alpha(x + 250, y + 100)),
          line: alpha(boxes[2][0] + 200, boxes[2][1])
        };
      }, { data: png.toString("base64"), boxes });
      assert.deepEqual(result.size, [side, side]);
      assert.equal(result.outside, 0);
      assert.deepEqual(result.inside, [255, 255, 255, 255, 0]);
      if (side === 4096) assert.equal(result.line, 255);
      console.log(side, "PASS", result);
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

test().catch(error => { console.error(error); process.exitCode = 1; });
