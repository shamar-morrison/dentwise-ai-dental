"use client";

// Client-only wrapper: nextjs-toploader ships as CommonJS, which the RSC build
// cannot import directly from a Server Component like the root layout. Its
// default import can also arrive as the module object ({ default }) under
// Vite's CommonJS interop, so unwrap it.
import NextTopLoaderModule, { type NextTopLoaderProps } from "nextjs-toploader";
import type { ComponentType } from "react";

const NextTopLoader = ((NextTopLoaderModule as unknown as { default?: unknown }).default ??
  NextTopLoaderModule) as ComponentType<NextTopLoaderProps>;

export default function TopLoader(props: NextTopLoaderProps) {
  return <NextTopLoader {...props} />;
}
