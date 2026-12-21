import { describe, expect, it } from "vitest";

import { parse } from "../src";

describe("parse dir", () => {
  it("keeps the root as dir for root-only paths", () => {
    expect(parse("/").dir).toBe("/");
    expect(parse("//").dir).toBe("/");
  });

  it("keeps the parent dir for nested paths", () => {
    expect(parse("/a/b").dir).toBe("/a");
    expect(parse("a/b").dir).toBe("a");
  });

  it("keeps '.' as dir when the path has an explicit './' segment", () => {
    expect(parse("./file")).toEqual({
      root: "",
      dir: ".",
      base: "file",
      ext: "",
      name: "file",
    });
  });

  it("returns an empty dir when only trailing separators follow the base", () => {
    expect(parse("file//")).toEqual({
      root: "",
      dir: "",
      base: "file",
      ext: "",
      name: "file",
    });
    expect(parse("a///").dir).toBe("");
  });
});
