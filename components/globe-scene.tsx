"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { isWebGLSupported } from "@/lib/webgl-detect";
import { FallbackView } from "./fallback-view";
import { GlobeErrorBoundary } from "./globe-error-boundary";

const GlobeClient = dynamic(
  () => {
    if (typeof self !== "undefined" && !self.GPUShaderStage) {
      Object.assign(self, {
        GPUShaderStage: { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 },
      });
    }
    return import("./globe-client").then((m) => m.GlobeClient);
  },
  { ssr: false }
);

const subscribe = () => () => {};

function useWebGL(): boolean | null {
  return useSyncExternalStore(
    subscribe,
    () => isWebGLSupported(),
    () => null
  );
}

export function GlobeScene() {
  const hasWebGL = useWebGL();

  if (hasWebGL === null) return null;
  if (hasWebGL === false) return <FallbackView />;

  return (
    <GlobeErrorBoundary>
      <GlobeClient />
    </GlobeErrorBoundary>
  );
}
