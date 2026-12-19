import { describe, expect, it } from "vitest";

import { parse } from "../src";

describe("parse root detection", () => {
  it("does not treat a drive-letter-like segment in the middle of a relative path as root", () => {
    expect(parse("foo/c:/bar.txt")).to.deep.equal({
      root: "",
      dir: "foo/c:",
      base: "bar.txt",
      ext: ".txt",
      name: "bar",
    });
    expect(parse(String.raw`dir\d:\file`).root).to.equal("");
  });

  it("still detects a drive letter root at the start", () => {
    expect(parse("c:/bar.txt").root).to.equal("c:/");
    expect(parse(String.raw`D:\file`).root).to.equal("D:/");
  });

  it("returns an empty root for paths without a root", () => {
    expect(parse("file.txt").root).to.equal("");
    expect(parse("").root).to.equal("");
  });
});
