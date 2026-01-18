import React, { useEffect, useRef, useState } from "react";
import { X, Camera, Video, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";

const ReelCameraModal = ({ open, onClose, onSave }) => {
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const [stream, setStream] = useState(null);
  const [recording, setRecording] = useState(false);
  const [facingMode, setFacingMode] = useState("environment");

  useEffect(() => {
    if (!open) return;

    startCamera();

    return () => {
      stopCamera();
    };
  }, [open, facingMode]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          aspectRatio: 9 / 16,
        },
        audio: true,
      });

      videoRef.current.srcObject = mediaStream;
      setStream(mediaStream);
    } catch (err) {
      console.error("Camera error:", err);
      alert("Camera access denied");
      onClose();
    }
  };

  const stopCamera = () => {
    stream?.getTracks().forEach((track) => track.stop());
  };

  const startRecording = () => {
    chunksRef.current = [];
    const recorder = new MediaRecorder(stream, {
      mimeType: "video/webm",
    });

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      const videoUrl = URL.createObjectURL(blob);
      onSave(videoUrl);
      onClose();
    };

    recorder.start();
    mediaRecorderRef.current = recorder;
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  const switchCamera = () => {
    setFacingMode((prev) =>
      prev === "user" ? "environment" : "user"
    );
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black">
      {/* Camera Preview */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
      />

      {/* Top Bar */}
      <div className="absolute top-4 left-0 right-0 flex justify-between px-4">
        <Button
          size="icon"
          variant="ghost"
          onClick={onClose}
          className="text-white"
        >
          <X />
        </Button>

        <Button
          size="icon"
          variant="ghost"
          onClick={switchCamera}
          className="text-white"
        >
          <RotateCcw />
        </Button>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        {!recording ? (
          <Button
            size="lg"
            onClick={startRecording}
            className="rounded-full bg-red-500 hover:bg-red-600 w-20 h-20"
          >
            <Video className="w-8 h-8 text-white" />
          </Button>
        ) : (
          <Button
            size="lg"
            onClick={stopRecording}
            className="rounded-full bg-white w-20 h-20"
          >
            <div className="w-6 h-6 bg-red-500 rounded-sm" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default ReelCameraModal;
