"use client";

import type { ReactNode } from "react";
import { Direction } from "radix-ui";
import type { Direction as Dir } from "@/lib/store";

/** Radix primitives (menus, accordion, sheet focus) follow the store direction. */
export function DirectionProvider({ dir, children }: { dir: Dir; children: ReactNode }) {
  return <Direction.Provider dir={dir}>{children}</Direction.Provider>;
}
