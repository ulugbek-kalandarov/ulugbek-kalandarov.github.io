import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { resolveTheme } from "./theme";

describe("portfolio theme preference", () => {
  test("follows a dark system when no choice is saved", () => assert.equal(resolveTheme(null, true), "dark"));
  test("follows a light system when no choice is saved", () => assert.equal(resolveTheme(null, false), "light"));
  test("saved light overrides a dark system", () => assert.equal(resolveTheme("light", true), "light"));
  test("saved dark overrides a light system", () => assert.equal(resolveTheme("dark", false), "dark"));
  test("ignores invalid saved choices", () => assert.equal(resolveTheme("invalid", false), "light"));
});
