"use client";

import { useEffect, useRef, useState } from "react";
import type { Socket } from "socket.io-client";

const ICE_SERVERS: RTCIceServer[] = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
];

interface WebRTCOptions {
  socket: Socket | null;
  roomId: string | null;
  playerId: string | null;
  opponentId: string | null;
  localStream: MediaStream | null;
  enabled: boolean;
}

export function useWebRTC({
  socket,
  roomId,
  playerId,
  opponentId,
  localStream,
  enabled,
}: WebRTCOptions) {
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [connected, setConnected] = useState(false);

  const isInitiator =
    playerId && opponentId ? playerId < opponentId : false;

  useEffect(() => {
    if (!enabled || !socket || !roomId || !playerId || !localStream) {
      return;
    }

    const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    pcRef.current = pc;

    localStream.getTracks().forEach((track) => {
      pc.addTrack(track, localStream);
    });

    pc.ontrack = (event) => {
      const [stream] = event.streams;
      if (stream) setRemoteStream(stream);
    };

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("webrtc-ice", {
          roomId,
          from: playerId,
          candidate: event.candidate,
        });
      }
    };

    pc.onconnectionstatechange = () => {
      setConnected(pc.connectionState === "connected");
    };

    const handleOffer = async (data: {
      roomId: string;
      from: string;
      sdp: RTCSessionDescriptionInit;
    }) => {
      if (data.roomId !== roomId || data.from === playerId) return;
      if (pc.signalingState !== "stable") return;
      await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      socket.emit("webrtc-answer", { roomId, from: playerId, sdp: answer });
    };

    const handleAnswer = async (data: {
      roomId: string;
      from: string;
      sdp: RTCSessionDescriptionInit;
    }) => {
      if (data.roomId !== roomId || data.from === playerId) return;
      await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
    };

    const handleIce = async (data: {
      roomId: string;
      from: string;
      candidate: RTCIceCandidateInit;
    }) => {
      if (data.roomId !== roomId || data.from === playerId) return;
      try {
        await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
      } catch {
        // ICE candidate may arrive before remote description
      }
    };

    socket.on("webrtc-offer", handleOffer);
    socket.on("webrtc-answer", handleAnswer);
    socket.on("webrtc-ice", handleIce);

    const startCall = async () => {
      if (!isInitiator) return;
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.emit("webrtc-offer", { roomId, from: playerId, sdp: offer });
    };

    const timer = setTimeout(startCall, 800);

    return () => {
      clearTimeout(timer);
      socket.off("webrtc-offer", handleOffer);
      socket.off("webrtc-answer", handleAnswer);
      socket.off("webrtc-ice", handleIce);
      pc.close();
      pcRef.current = null;
      setRemoteStream(null);
      setConnected(false);
    };
  }, [socket, roomId, playerId, opponentId, localStream, enabled, isInitiator]);

  return { remoteStream, connected };
}
