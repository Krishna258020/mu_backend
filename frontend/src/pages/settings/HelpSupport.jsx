import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const HelpSupport = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft />
        </button>
        <h2 className="ml-3 text-lg font-bold">Help & Support</h2>
      </div>

      <div className="bg-white rounded-xl p-4 space-y-4 shadow text-sm">
        <p><strong>How do I upload reels?</strong><br />Go to Profile → Channels.</p>
        <p><strong>How to contact support?</strong><br />support@mukshi.app</p>
        <p><strong>Report abuse?</strong><br />Use report button on content.</p>
      </div>
    </div>
  );
};

export default HelpSupport;
