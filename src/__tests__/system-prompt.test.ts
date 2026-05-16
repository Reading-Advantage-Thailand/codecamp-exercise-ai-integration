import { describe, it, expect } from "vitest";
import { systemPrompt } from "../lib/system-prompt.js";

describe("systemPrompt", () => {
  it("is a non-empty string", () => {
    expect(typeof systemPrompt).toBe("string");
    expect(systemPrompt.length).toBeGreaterThan(10);
  });

  it("describes a persona or role", () => {
    const lower = systemPrompt.toLowerCase();
    const hasPersona = lower.includes("you are") || lower.includes("act as") || lower.includes("your role");
    expect(hasPersona).toBe(true);
  });
});
