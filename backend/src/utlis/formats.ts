import { FormatRegistry } from "@sinclair/typebox";
import { currencies } from "../types/currency";

export function initFormats() {
  FormatRegistry.Set("currency", (value: string) => {
    return currencies.includes(value as any);
  });

  FormatRegistry.Set("positiveNumber", (value: string) => {
    return /^\d+(\.\d{1,2})?$/.test(value);
  }); // 1.
}
