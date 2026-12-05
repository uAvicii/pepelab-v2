import type { CSSProperties } from "react";

/** 把原页面里的行内样式（含 CSS 变量）转成 React style。 */
export function cssVars(style: string): CSSProperties {
  const result: Record<string, string> = {};
  for (const part of style.split(";")) {
    const index = part.indexOf(":");
    if (index <= 0) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (key && value) result[key] = value;
  }
  return result;
}
