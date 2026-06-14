import { describe, expect, it } from "vitest";
import { translations } from "./translations";

function flattenKeys(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return [prefix];
  }
  const keys: string[] = [];
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    const path = prefix ? `${prefix}.${key}` : key;
    keys.push(...flattenKeys(child, path));
  }
  return keys;
}

describe("i18n translation parity", () => {
  const enKeys = new Set(flattenKeys(translations.en));
  const arKeys = new Set(flattenKeys(translations.ar));

  it("has an Arabic counterpart for every English key", () => {
    const missingInAr = [...enKeys].filter((key) => !arKeys.has(key)).sort();
    expect(missingInAr, `Missing Arabic translations:\n${missingInAr.join("\n")}`).toEqual([]);
  });

  it("has an English counterpart for every Arabic key", () => {
    const missingInEn = [...arKeys].filter((key) => !enKeys.has(key)).sort();
    expect(missingInEn, `Extra Arabic keys with no English source:\n${missingInEn.join("\n")}`).toEqual([]);
  });
});
