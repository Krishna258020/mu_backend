import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Home, Play, PlusCircle, MessageSquare, User } from "lucide-react";

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: "home", label: "Home", icon: Home, path: "/home" },
    { id: "channels", label: "Channels", icon: Play, path: "/channels" },
    { id: "sell", label: "Sell", icon: PlusCircle, path: "/create-listing" },
    { id: "messages", label: "Messages", icon: MessageSquare, path: "/messages" },
    { id: "profile", label: "Profile", icon: User, path: "/profile" },
  ];

  const isActive = (path) =>
    location.pathname === path ||
    (path !== "/home" && location.pathname.startsWith(path));

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <nav className="flex items-center justify-around px-2 py-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);

          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center px-3 py-2 rounded-xl transition-all duration-200 min-w-[64px] ${
                active
                  ? "text-emerald-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <div className={`relative ${active ? "scale-110" : ""}`}>
                <Icon className="w-6 h-6" strokeWidth={active ? 2.5 : 2} />
                {active && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                )}
              </div>
              <span
                className={`text-xs mt-1 font-medium ${
                  active ? "text-emerald-600" : "text-gray-600"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default BottomNav;
