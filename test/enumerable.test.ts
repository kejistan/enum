import { expect, test } from "vitest";
import { Enum } from "../src/index";

const StringExample = Enum({
  ONE: "one",
  TWO: "two",
});

test("values are enumerable", () => {
  expect(Object.values(StringExample)).toContain("one");
  expect(Object.values(StringExample)).toContain("two");
});

test("methods are not enumerable", () => {
  expect(Object.keys(StringExample)).not.toContain("cast");
  expect(Object.keys(StringExample)).not.toContain("isValid");
  expect(Object.keys(StringExample)).not.toContain("members");
  expect(Object.keys(StringExample)).not.toContain("getName");
});
