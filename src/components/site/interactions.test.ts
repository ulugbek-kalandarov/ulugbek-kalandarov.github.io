import { test } from "node:test";
import { strict as assert } from "node:assert";
import { formatCountValue } from "./interactions";

test("count-up formatting preserves grouped campaign totals", () => {
  assert.equal(formatCountValue("43,211", 0), "0");
  assert.equal(formatCountValue("43,211", 43211), "43,211");
});

test("count-up formatting preserves decimal precision and prefixes", () => {
  assert.equal(formatCountValue("~2.0%", 0), "~0.0%");
  assert.equal(formatCountValue("~2.0%", 2), "~2.0%");
  assert.equal(formatCountValue("~$2.39", 2.39), "~$2.39");
});
