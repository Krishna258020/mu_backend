import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Video,
  PawPrint,
} from "lucide-react";
import { Button } from "../components/ui/button";

/* -------- MOCK DATA (replace with backend later) -------- */
const notifications = [
  {
    id: "n1",
    type: "like",
    title: "New Like",
    description: "Someone liked your pet listing 🐶",
    time: "2 min ago",
    icon: Heart,
    color: "text-red-500",
  },
  {
    id: "n2",
    type: "message",
    title: "New Message",
    description: "You received a new message",
    time: "10 min ago",
    icon: MessageCircle,
    color: "text-blue-500",
  },
  {
    id: "n3",
    type: "reel",
    title: "Reel Interaction",
    description: "Your reel is getting attention 🔥",
    time: "1 hour ago",
    icon: Video,
    color: "text-purple-500",
  },
  {
    id: "n4",
    type: "system",
    title: "Mukshi Update",
    description: "New features added for pet services",
    time: "Yesterday",
    icon: PawPrint,
    color: "text-emerald-600",
  },
];

const NotificationsScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================= HEADER ================= */}
      <div className="sticky top-0 z-20 bg-white border-b border-gray-200">
        <div className="flex items-center gap-3 px-4 py-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-bold text-gray-900">
            Notifications
          </h1>
        </div>
      </div>

      {/* ================= LIST ================= */}
      <div className="px-4 py-4 space-y-3">
        {notifications.length ? (
          notifications.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm active:scale-[0.98] transition"
              >
                <div
                  className={`w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center ${item.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">
                    {item.title}
                  </p>
                  <p className="text-sm text-gray-600">
                    {item.description}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {item.time}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-20 text-gray-500">
            No notifications yet
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsScreen;
