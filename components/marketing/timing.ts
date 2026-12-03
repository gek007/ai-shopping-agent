import type { CSSProperties } from "react";

/** When an element joins its block's entrance, in ms from the start. */
export const at = (ms: number) => ({ "--at": ms }) as CSSProperties;
