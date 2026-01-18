import React, { useState, useEffect } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HomeBanner = () => {
  const navigate = useNavigate();

  // Persist collapse state like PhonePe
  const [collapsed, setCollapsed] = useState(
    localStorage.getItem("homeBannerCollapsed") === "true"
  );

  useEffect(() => {
    localStorage.setItem("homeBannerCollapsed", collapsed);
  }, [collapsed]);

  return (
    <div className="px-4 mt-3">
      <div className="bg-white rounded-2xl overflow-hidden border shadow-sm">
        {/* ===== EXPANDED ===== */}
        {!collapsed && (
          <div className="relative">
            {/* IMAGE */}
            <img
                src="/assets/home-banner.png"
                alt="Pet care banner"
                className="w-full h-[150px] object-cover object-[80%_20%]"
                />


            {/* OVERLAY CONTENT */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent p-4 flex flex-col justify-center">
              <h3 className="text-white text-sm font-semibold">
                Trusted Pet Care & Adoption
              </h3>
              <p className="text-white/90 text-xs mt-1 max-w-[70%]">
                Verified doctors, adoption & services near you
              </p>

              <button
                onClick={() => navigate("/pet-services")}
                className="mt-2 w-fit bg-white text-emerald-600 text-xs font-medium px-3 py-1.5 rounded-full"
              >
                Explore services
              </button>
            </div>

            {/* COLLAPSE BUTTON */}
            <button
              onClick={() => setCollapsed(true)}
              className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-white/80 rounded-full p-1"
            >
              <ChevronUp className="w-4 h-4 text-gray-700" />
            </button>
          </div>
        )}

        {/* ===== COLLAPSED ===== */}
        {collapsed && (
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-xs text-gray-700">
              🐾 Trusted pet care near you
            </span>
            <button onClick={() => setCollapsed(false)}>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeBanner;
