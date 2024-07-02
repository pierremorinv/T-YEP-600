import { FormatRegistry } from "@sinclair/typebox";

export function initFormats() {
  FormatRegistry.Set("e.164", (value: string) => {
    return /^\+[1-9]\d{1,14}$/.test(value);
  });

  FormatRegistry.Set("latinName", (value: string) => {
    // All letters (including those with accents) and `space`, ., ', -
    return /^[A-Za-zÀ-ÖØ-öø-ÿ \.'-]+$/.test(value);
  });

  FormatRegistry.Set("username", (value: string) => {
    // Letters, numbers and ., -
    return /^[A-Za-z0-9\.-]+$/.test(value);
  });
}
