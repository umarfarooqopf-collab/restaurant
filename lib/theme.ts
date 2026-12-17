import { theme } from "@/config/theme";

const toKebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** Turns config/theme.ts into a :root CSS variable block */
export function themeToCss(): string {
  const vars: string[] = [];
  for (const [key, value] of Object.entries(theme.colors)) vars.push(`--color-${toKebab(key)}:${value};`);
  for (const [key, value] of Object.entries(theme.radius)) vars.push(`--radius-${key}:${value};`);
  vars.push(`--container-width:${theme.containerWidth};`);
  return `:root{${vars.join("")}}`;
}
