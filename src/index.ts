import { stringWords } from "@lucid-softworks/string-words";

/** Convert text to lowercase kebab case. */
export function kebabCase(value: string): string {
  return stringWords(value)
    .map((word) => word.toLowerCase())
    .join("-");
}
