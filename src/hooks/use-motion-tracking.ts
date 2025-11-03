"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { useToast } from "@/hooks/use-toast";

const SMOOTHING_FACTOR = 0.1;
const STILLNESS_THRESHOLD = 0.1;
const HISTORY_LENGTH = 20;

export function useMotionTracking() {
  const [stillness, setStillness] = useState(100);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const motionHistory = useRef<number[]>([]);
  const smoothedMagnitude = useRef(0);
  const { toast } = useToast();

  const handleMotionEvent = useCallback((event: DeviceMotionEvent) => {
    const { accelerationIncludingGravity } = event;
    if (!accelerationIncludingGravity?.x) {
      return;
    }

    const { x, y, z } = accelerationIncludingGravity;
    const magnitude = Math.sqrt(x! * x! + y! * y! + z! * z!);
    
    smoothedMagnitude.current = (magnitude * SMOOTHING_FACTOR) + (smoothedMagnitude.current * (1 - SMOOTHING_FACTOR));
    
    motionHistory.current.push(smoothedMagnitude.current);
    if (motionHistory.current.length > HISTORY_LENGTH) {
      motionHistory.current.shift();
    }
    
    if (motionHistory.current.length < 2) {
      return;
    }

    const mean = motionHistory.current.reduce((a, b) => a + b, 0) / motionHistory.current.length;
    const variance = motionHistory.current.reduce((a, b) => a + (b - mean) ** 2, 0) / motionHistory.current.length;
    
    const newStillness = Math.max(0, Math.min(100, 100 - (variance / STILLNESS_THRESHOLD) * 100));
    setStillness(newStillness);
  }, []);

  const requestPermission = useCallback(async () => {
    if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
      try {
        const permissionState = await (DeviceMotionEvent as any).requestPermission();
        if (permissionState === 'granted') {
          window.addEventListener('devicemotion', handleMotionEvent);
          setPermissionGranted(true);
        } else {
          setPermissionGranted(false);
          toast({
            title: "Permission Denied",
            description: "Motion tracking is required for this experience.",
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error("Motion permission request error:", error);
        setPermissionGranted(false);
      }
    } else {
      window.addEventListener('devicemotion', handleMotionEvent);
      setPermissionGranted(true);
    }
  }, [handleMotionEvent, toast]);

  useEffect(() => {
    if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
        setPermissionGranted(false);
    } else {
        setPermissionGranted(true);
    }

    return () => {
      window.removeEventListener('devicemotion', handleMotionEvent);
    };
  }, []);

   useEffect(() => {
    if (permissionGranted === true) {
        window.addEventListener('devicemotion', handleMotionEvent);
        return () => window.removeEventListener('devicemotion', handleMotionEvent);
    }
  }, [permissionGranted, handleMotionEvent]);

  return { stillness, requestPermission, permissionGranted, setStillness };
}
