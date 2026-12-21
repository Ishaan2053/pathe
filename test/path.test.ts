import { describe, expect, it, vi } from "vitest";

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

describe("delimiter", () => {
  async function importDelimiterWith(
    property: "platform" | "process",
    value: unknown,
  ) {
    const target: object =
      property === "platform" ? globalThis.process : globalThis;
    const original = Object.getOwnPropertyDescriptor(target, property)!;
    Object.defineProperty(target, property, {
      value,
      configurable: true,
      writable: true,
    });
    try {
      vi.resetModules();
      const mod = await import("../src/path");
      return mod.delimiter;
    } finally {
      Object.defineProperty(target, property, original);
      vi.resetModules();
    }
  }

  it("is ';' on windows", async () => {
    expect(await importDelimiterWith("platform", "win32")).toBe(";");
  });

  it("is ':' on non-windows platforms", async () => {
    expect(await importDelimiterWith("platform", "linux")).toBe(":");
    expect(await importDelimiterWith("platform", "darwin")).toBe(":");
  });

  it("is ':' when there is no global process", async () => {
    expect(await importDelimiterWith("process", undefined)).toBe(":");
  });
});
