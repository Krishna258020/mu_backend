import React from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Stethoscope, PawPrint, LogOut } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { Button } from "../components/ui/button";

const HomeHamburger = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="w-6 h-6 text-gray-800" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-72">
        <SheetHeader>
          <SheetTitle className="text-lg font-bold">
            Services
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-3">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3"
            onClick={() => navigate("/doctor")}
          >
            <Stethoscope className="w-5 h-5" />
            Doctor Service
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start gap-3"
            onClick={() => navigate("/pet-services")}
          >
            <PawPrint className="w-5 h-5" />
            Pet Services
          </Button>

          <div className="border-t pt-4 mt-4">
            <Button
              variant="destructive"
              className="w-full justify-start gap-3"
              onClick={handleLogout}
            >
              <LogOut className="w-5 h-5" />
              Logout
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default HomeHamburger;
