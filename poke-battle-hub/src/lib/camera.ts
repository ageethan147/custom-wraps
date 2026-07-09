export interface CameraConstraints {
  facingMode?: "user" | "environment";
  width?: number;
  height?: number;
}

export async function requestCameraStream(
  constraints: CameraConstraints = {},
): Promise<MediaStream> {
  const { facingMode = "environment", width = 1280, height = 720 } =
    constraints;

  return navigator.mediaDevices.getUserMedia({
    video: {
      facingMode: { ideal: facingMode },
      width: { ideal: width },
      height: { ideal: height },
    },
    audio: false,
  });
}

export function captureFrameFromVideo(
  video: HTMLVideoElement,
  quality = 0.85,
): string {
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth || 640;
  canvas.height = video.videoHeight || 480;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}

export function stopMediaStream(stream: MediaStream | null) {
  if (!stream) return;
  stream.getTracks().forEach((track) => track.stop());
}
