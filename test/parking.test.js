const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { describeEntrance, describeExit } = require("../site/parking.js");

const site = path.join(__dirname, "..", "site");

test("welcome page shows the title and the Open Gate button", () => {
  const html = fs.readFileSync(path.join(site, "index.html"), "utf8");
  assert.match(html, /Welcome to Freiburg Central Parking/);
  assert.match(html, />Open Gate</);
});

test("exit page shows the Open Gate button", () => {
  const html = fs.readFileSync(path.join(site, "exit", "index.html"), "utf8");
  assert.match(html, /Exit from Here/);
  assert.match(html, />Open Gate</);
});

test("every local file a page loads exists", () => {
  for (const page of ["index.html", "exit/index.html"]) {
    const html = fs.readFileSync(path.join(site, page), "utf8");
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const file = path.join(site, path.dirname(page), ref);
      assert.ok(fs.existsSync(file), `${page} loads missing ${ref}`);
    }
  }
});

test("a car that is too far gets the come-closer error without a plate", () => {
  const view = describeEntrance({ error: "too far", carSize: "", parkingArea: "", plateNumber: "" });
  assert.deepStrictEqual(view, {
    tone: "error",
    showPlate: false,
    lines: ["Car is too far", "Please come closer 🚙"],
  });
});

test("an extra large car is turned away", () => {
  const view = describeEntrance({ error: null, carSize: "ExtraLarge", parkingArea: "B", plateNumber: "1" });
  assert.strictEqual(view.tone, "error");
  assert.strictEqual(view.lines[1], "Sorry no available spaces for");
});

test("a full parking is reported", () => {
  const view = describeEntrance({ error: null, carSize: "Medium", parkingArea: "No Free Parking Places", plateNumber: "1" });
  assert.strictEqual(view.tone, "error");
  assert.match(view.lines[1], /check later/);
});

test("a car with space is sent to its section", () => {
  const view = describeEntrance({ error: null, carSize: "Medium", parkingArea: "B", plateNumber: "1" });
  assert.deepStrictEqual(view, {
    tone: "success",
    showPlate: true,
    lines: ["Medium sized car detected 📸", "Please proceed to B"],
  });
});

test("exit says goodbye only when the car has left", () => {
  assert.deepStrictEqual(describeExit(true, { message: "Car has left the parking" }), { goodbye: true, message: null });
  assert.deepStrictEqual(describeExit(true, { message: "No car" }), { goodbye: false, message: "No car" });
  assert.strictEqual(describeExit(false, null).message, "An error occurred while checking the car status.");
});
