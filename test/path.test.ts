import { describe, expect, it } from "vitest";

import { parse } from "../src";

describe("parse root", () => {
  it("only detects a drive letter root at the start of the path", () => {
    expect(parse("dir/C:/file.txt").root).toBe("");
    expect(parse(String.raw`dir\C:\file.txt`).root).toBe("");
    expect(parse("./C:/file.txt").root).toBe("");
  });

  it("detects a drive letter root at the start of the path", () => {
    expect(parse("c:/dir/file.txt").root).toBe("c:/");
    expect(parse(String.raw`c:\dir\file.txt`).root).toBe("c:/");
  });

  it("returns an empty root for relative paths", () => {
    expect(parse("dir/file.txt").root).toBe("");
    expect(parse("file.txt").root).toBe("");
  });
});
