import { useEffect, useRef } from 'react';
import { getSharedDemoGameEngine, type FrameTelemetry } from '../engine/demoGameEngine';

/**
 * Subscribes directly to the 60fps animation telemetry stream without causing
 * React component re-renders on every animation frame.
 */
export function useMultiplierAnimation(onFrame: (frame: FrameTelemetry) => void): void {
  const callbackRef = useRef(onFrame);
  callbackRef.current = onFrame;

  useEffect(() => {
    const engine = getSharedDemoGameEngine();
    const unsubscribe = engine.subscribeFrame((frame) => {
      callbackRef.current(frame);
    });
    return unsubscribe;
  }, []);
}
