import { describe, expect, it } from "vitest";

import { parse } from "../src";

describe("parse dir", () => {
  it("keeps the root as dir for the root path", () => {
    expect(parse("/").dir).toBe("/");
  });

  it("keeps '.' as dir for an explicit relative path", () => {
    expect(parse("./a").dir).toBe(".");
    expect(parse("./a/").dir).toBe(".");
  });

  it("returns an empty dir when only trailing separators follow the name", () => {
    expect(parse("a/").dir).toBe("");
    expect(parse("a//").dir).toBe("");
    expect(parse("a///").dir).toBe("");
  });
});
