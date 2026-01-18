import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate splash screen duration
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-orange-400/20 rounded-full -top-20 -left-20 animate-pulse" />
        <div className="absolute w-80 h-80 bg-emerald-300/20 rounded-full -bottom-20 -right-20 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Logo Container */}
      <div className="relative z-10 flex flex-col items-center space-y-8 animate-fade-in">
        {/* Logo Circle */}
        <div className="relative">
          <div className="w-44 h-44 bg-white rounded-full flex items-center justify-center shadow-2xl animate-bounce-slow">
            {/* Simplified Logo - Pet silhouette with sun */}
            <div className="relative w-32 h-32">
              {/* Orange Sun */}
              <div className="absolute top-2 right-4 w-16 h-16 bg-orange-500 rounded-full" />
              
              {/* Pet Silhouette */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full fill-gray-900"
              >
                {/* Simple running pet shape */}
                <ellipse cx="30" cy="45" rx="18" ry="15" />
                <ellipse cx="55" cy="50" rx="22" ry="18" />
                <path d="M 20 35 Q 15 20 10 25 Q 5 30 12 32 Z" />
                <path d="M 40 35 Q 45 20 50 25 Q 55 30 48 32 Z" />
                <path d="M 75 50 Q 85 45 90 52 Q 92 58 85 58 Z" />
                <rect x="15" y="58" width="4" height="15" rx="2" />
                <rect x="30" y="58" width="4" height="15" rx="2" />
                <rect x="50" y="65" width="4" height="12" rx="2" />
                <rect x="65" y="65" width="4" height="12" rx="2" />
              </svg>
            </div>
          </div>
        </div>

        {/* Brand Name */}
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold text-white tracking-tight">
            Mukshi
          </h1>
          <p className="text-emerald-50 text-lg font-light tracking-wide">
            Find Your Perfect Companion
          </p>
        </div>

        {/* Loading Indicator */}
        <div className="flex space-x-2 mt-8">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
