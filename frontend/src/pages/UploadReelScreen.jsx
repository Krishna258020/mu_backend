import React, { useState } from "react";

const UploadReelScreen = () => {
  const [video, setVideo] = useState(null);

  return (
    <div className="p-4">
      <h1 className="text-lg font-bold mb-4">Upload Reel</h1>

      <input
        type="file"
        accept="video/*"
        onChange={(e) => setVideo(e.target.files[0])}
      />

      <button
        disabled={!video}
        className="mt-4 w-full bg-emerald-500 text-white py-2 rounded-lg"
      >
        Upload
      </button>
    </div>
  );
};

export default UploadReelScreen;
