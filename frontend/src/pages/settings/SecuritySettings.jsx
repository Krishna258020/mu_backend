import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, Smartphone, LogOut } from "lucide-react";
import { Button } from "../../components/ui/button";

const SecuritySettings = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-4">
      <div className="flex items-center">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft />
        </button>
        <h2 className="ml-3 text-lg font-bold">Security</h2>
      </div>

      <div className="bg-white rounded-xl p-4 space-y-4 shadow">
        <Button variant="outline" className="w-full justify-start">
          <Lock className="w-4 h-4 mr-2" />
          Change Password (Backend)
        </Button>

        <Button variant="outline" className="w-full justify-start">
          <Smartphone className="w-4 h-4 mr-2" />
          Two-Factor Authentication
        </Button>

        <Button variant="outline" className="w-full justify-start">
          Active Sessions & Devices
        </Button>
      </div>

      <Button
        onClick={logout}
        className="w-full border-red-500 text-red-600"
        variant="outline"
      >
        <LogOut className="w-4 h-4 mr-2" />
        Logout
      </Button>
    </div>
  );
};

export default SecuritySettings;
