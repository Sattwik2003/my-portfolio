import { useSyncExternalStore } from 'react';

/** Shared between the corner guide and the roadmap so there is only ever one Zip on screen. */
let inRoad = false;
const subs = new Set<() => void>();

export function setInRoad(v: boolean) {
  if (v === inRoad) return;
  inRoad = v;
  subs.forEach((f) => f());
}

export function useInRoad() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => inRoad,
    () => false,
  );
}

/** Where the path starts and ends, relative to the #roadmap box (set by StepFlow). */
export const roadGeom = { start: { x: 0, y: 0 }, end: { x: 0, y: 0 } };
