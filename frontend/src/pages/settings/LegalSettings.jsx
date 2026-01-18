import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const LegalSettings = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft />
        </button>
        <h1 className="text-lg font-bold ml-3">Legal</h1>
      </div>

      <div className="bg-white rounded-xl shadow p-4 space-y-4 text-sm text-gray-600">
        <p>
          <strong>Privacy Policy</strong><br />
          Your data is stored securely and never shared without consent.
        </p>

        <p>
          <strong>Terms & Conditions</strong><br />
          Using this app means you agree to our platform rules.
        </p>

        <p className="text-xs text-gray-400">
          © 2026 Mukshi. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LegalSettings;
