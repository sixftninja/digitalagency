import type { CSSProperties } from "react";

/**
 * Parses a plain CSS declaration string ("display:flex;gap:8px") into a
 * React style object. Used to port the v3 bundle's inline styles verbatim,
 * preserving exact visual fidelity instead of hand-translating hundreds of
 * one-off style strings into a utility-class system.
 */
export function css(declarations: string): CSSProperties {
  const style: Record<string, string> = {};
  declarations.split(";").forEach((rule) => {
    const idx = rule.indexOf(":");
    if (idx === -1) return;
    const prop = rule.slice(0, idx).trim();
    const value = rule.slice(idx + 1).trim();
    if (!prop || !value) return;
    const camel = prop.startsWith("--")
      ? prop
      : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    style[camel] = value;
  });
  return style as CSSProperties;
}
