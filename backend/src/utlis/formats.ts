import { FormatRegistry } from "@sinclair/typebox";
import { currencies } from "../types/currency";

export function initFormats() {
  FormatRegistry.Set("currency", (value: string) => {
    return currencies.includes(value as any);
  });
}
