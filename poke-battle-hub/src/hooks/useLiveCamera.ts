"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  captureFrameFromVideo,
  requestCameraStream,
  stopMediaStream,
  type CameraConstraints,
} from "@/lib/camera";

export function useLiveCamera(constraints?: CameraConstraints) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const start = useCallback(async () => {
    try {
      setError(null);
      const mediaStream = await requestCameraStream(constraints);
      streamRef.current = mediaStream;
      setStream(mediaStream);
      setActive(true);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Camera access denied";
      setError(message);
      setActive(false);
    }
  }, [constraints]);

  const stop = useCallback(() => {
    stopMediaStream(streamRef.current);
    streamRef.current = null;
    setStream(null);
    setActive(false);
  }, []);

  const captureFrame = useCallback(() => {
    if (!videoRef.current || !active) return "";
    return captureFrameFromVideo(videoRef.current);
  }, [active]);

  useEffect(() => {
    if (!stream || !videoRef.current) return;
    videoRef.current.srcObject = stream;
    videoRef.current.play().catch(() => {});
  }, [stream]);

  useEffect(() => {
    return () => stop();
  }, [stop]);

  return {
    videoRef,
    stream,
    active,
    error,
    start,
    stop,
    captureFrame,
  };
}
