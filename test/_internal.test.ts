import { describe, expect, it } from "vitest";

import { normalizeWindowsPath } from "../src/_internal";

describe("normalizeWindowsPath", () => {
  const tests: [string, string][] = [
    // Drive letters are only uppercased for a "<letter>:/" prefix
    ["a:/foo", "A:/foo"],
    ["c:/foo", "C:/foo"],
    ["z:/foo", "Z:/foo"],
    [String.raw`z:\foo`, "Z:/foo"],
    ["C:/foo", "C:/foo"],
    // No colon after the first character
    ["ab/c", "ab/c"],
    ["c/foo", "c/foo"],
    // Colon but no slash after it
    ["c:foo", "c:foo"],
    ["c:", "c:"],
    // Non a-z first characters are left alone
    ["ä:/foo", "ä:/foo"],
    ["é:/foo", "é:/foo"],
  ];

  for (const [input, expected] of tests) {
    it(`${JSON.stringify(input)} -> ${JSON.stringify(expected)}`, () => {
      expect(normalizeWindowsPath(input)).to.equal(expected);
    });
  }
});
