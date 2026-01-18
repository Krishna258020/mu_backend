import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const ChatScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-4 border-b flex items-center space-x-2">
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-emerald-600"
        >
          ← Back
        </button>
        <h1 className="font-semibold">Chat ID: {id}</h1>
      </div>

      <div className="flex-1 p-4 text-gray-500">
        Chat UI coming soon…
      </div>
    </div>
  );
};

export default ChatScreen;
