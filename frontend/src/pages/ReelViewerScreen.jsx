import React from "react";
import { useParams } from "react-router-dom";

const ReelViewerScreen = () => {
  const { reelId } = useParams();

  return (
    <div className="h-screen w-full bg-black flex items-center justify-center">
      <video
        src={`/assets/reel${reelId}.mp4`}
        className="h-full w-full object-contain"
        controls
        autoPlay
        loop
      />
    </div>
  );
};

export default ReelViewerScreen;
