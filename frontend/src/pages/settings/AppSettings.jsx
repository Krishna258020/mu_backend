import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const AppSettings = () => {
  const navigate = useNavigate();
  const [autoplay, setAutoplay] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft />
        </button>
        <h2 className="ml-3 text-lg font-bold">App Preferences</h2>
      </div>

      <div className="bg-white rounded-xl p-4 space-y-4 shadow">
        <div className="flex justify-between items-center">
          <span>Autoplay Reels</span>
          <input
            type="checkbox"
            checked={autoplay}
            onChange={() => setAutoplay(!autoplay)}
          />
        </div>

        <div className="flex justify-between items-center">
          <span>Video Quality</span>
          <span className="text-gray-500">Auto</span>
        </div>

        <div className="flex justify-between items-center">
          <span>Language</span>
          <span className="text-gray-500">English</span>
        </div>
      </div>
    </div>
  );
};

export default AppSettings;
