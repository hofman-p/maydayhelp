"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { isWebGLSupported } from "@/lib/webgl-detect";
import { FallbackView } from "./fallback-view";

const GlobeClient = dynamic(
  () => import("./globe-client").then((m) => m.GlobeClient),
  { ssr: false }
);

const subscribe = () => () => {};

function useWebGL() {
  return useSyncExternalStore(
    subscribe,
    () => isWebGLSupported(),
    () => false
  );
}

export function GlobeScene() {
  const hasWebGL = useWebGL();

  if (!hasWebGL) {
    return <FallbackView />;
  }

  return <GlobeClient />;
}
