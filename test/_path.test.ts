import { describe, expect, it } from "vitest";

import { parse, resolve } from "../src";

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

describe("resolve without any path segment", () => {
  it("returns '.' and no UNC prefix when cwd is empty and no arguments are given", () => {
    const descriptor = Object.getOwnPropertyDescriptor(process, "cwd")!;
    Object.defineProperty(process, "cwd", { ...descriptor, value: () => "" });
    try {
      expect(resolve()).toBe(".");
      expect(resolve("", "")).toBe(".");
    } finally {
      Object.defineProperty(process, "cwd", descriptor);
    }
  });
});
