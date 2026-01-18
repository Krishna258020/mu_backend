import React from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Shield,
  Sliders,
  HelpCircle,
  FileText,
  ChevronRight,
} from "lucide-react";

const SettingItem = ({ icon: Icon, title, subtitle, onClick }) => (
  <button
    onClick={onClick}
    className="w-full flex items-center justify-between p-4 bg-white rounded-xl shadow-sm hover:bg-gray-50 transition"
  >
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
        <Icon className="w-5 h-5 text-emerald-600" />
      </div>
      <div className="text-left">
        <p className="font-semibold text-gray-900">{title}</p>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
    </div>
    <ChevronRight className="text-gray-400" />
  </button>
);

const SettingsScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-4 space-y-4">
      <h1 className="text-xl font-bold mb-2">Settings</h1>

      <SettingItem
        icon={User}
        title="Account Information"
        subtitle="Profile, address, contact details"
        onClick={() => navigate("/settings/account")}
      />

      <SettingItem
        icon={Shield}
        title="Security"
        subtitle="Password, login, sessions"
        onClick={() => navigate("/settings/security")}
      />

      <SettingItem
        icon={Sliders}
        title="App Preferences"
        subtitle="Playback, language, usage"
        onClick={() => navigate("/settings/app")}
      />

      <SettingItem
        icon={HelpCircle}
        title="Help & Support"
        subtitle="FAQs, contact us"
        onClick={() => navigate("/settings/help")}
      />

      <SettingItem
        icon={FileText}
        title="Legal"
        subtitle="Privacy policy, terms"
        onClick={() => navigate("/settings/legal")}
      />
    </div>
  );
};

export default SettingsScreen;
