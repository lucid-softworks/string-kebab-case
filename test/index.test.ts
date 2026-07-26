import { describe, expect, it } from "vitest";

import { kebabCase } from "../src/index.js";

describe("kebabCase", () => {
  it.each([
    ["helloWorld", "hello-world"],
    ["HTTP server_value", "http-server-value"],
    ["version 42", "version-42"],
    ["", ""],
  ])("converts %j", (value, expected) => {
    expect(kebabCase(value)).toBe(expected);
  });
});
