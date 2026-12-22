import { describe, expect, it } from "vitest";

import { matchGlob } from "../src/_glob";

describe("matchGlob", () => {
  it("keeps the output of a matched character class", () => {
    expect(matchGlob("[abc]", "a")).toBe(true);
    expect(matchGlob("[abc]", "d")).toBe(false);
    expect(matchGlob("file[0-9].txt", "file7.txt")).toBe(true);
    expect(matchGlob("file[0-9].txt", "fileX.txt")).toBe(false);
  });

  it("keeps the output of a matched numeric range", () => {
    expect(matchGlob("{1..3}", "2")).toBe(true);
    expect(matchGlob("{1..3}", "4")).toBe(false);
  });

  it("treats an unterminated character class as literal text", () => {
    expect(matchGlob("[abc", "[abc")).toBe(true);
    expect(matchGlob("[abc", "a")).toBe(false);
  });

  it("falls back to braces when a brace group is not a range", () => {
    expect(matchGlob("{a,b}", "a")).toBe(true);
    expect(matchGlob("{a,b}", "b")).toBe(true);
    expect(matchGlob("{a,b}", "c")).toBe(false);
    expect(matchGlob("{a}", "a")).toBe(true);
  });

  it("combines nested brace alternatives into a single alternation", () => {
    expect(matchGlob("x{a,{b,c}}y", "xay")).toBe(true);
    expect(matchGlob("x{a,{b,c}}y", "xcy")).toBe(true);
    expect(matchGlob("x{a,{b,c}}y", "xabcy")).toBe(false);
    expect(matchGlob("x{a,{b,c}}y", "xy")).toBe(false);
  });
});
