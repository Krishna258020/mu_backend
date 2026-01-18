import React from "react";
import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { Toaster } from "./components/ui/sonner";

// Pages
import SplashScreen from "./pages/SplashScreen";
import LoginScreen from "./pages/LoginScreen";
import RegisterScreen from "./pages/RegisterScreen";
import HomeScreen from "./pages/HomeScreen";
import PetDetailScreen from "./pages/PetDetailScreen";
import CreateListingScreen from "./pages/CreateListingScreen";
import ProfileScreen from "./pages/ProfileScreen";
import FavoritesScreen from "./pages/FavoritesScreen";
import MessagesScreen from "./pages/MessagesScreen";
import ChannelsScreen from "./pages/ChannelsScreen";
import DoctorScreen from "./pages/DoctorScreen";
import PetServicesScreen from "./pages/PetServicesScreen";
import ChatScreen from "./pages/ChatScreen";
import ChannelProfileScreen from "./pages/ChannelProfileScreen";
import ReelViewerScreen from "./pages/ReelViewerScreen";
import UploadReelScreen from "./pages/UploadReelScreen";
import SettingsScreen from "./pages/SettingsScreen";
import AccountSettings from "./pages/settings/AccountSettings";
import SecuritySettings from "./pages/settings/SecuritySettings";
import AppSettings from "./pages/settings/AppSettings";
import LegalSettings from "./pages/settings/LegalSettings";
import HelpSupport from "./pages/settings/HelpSupport";
import NotificationsScreen from "./pages/NotificationsScreen";

// Components
import BottomNav from "./components/BottomNav";

// Layout wrapper
const Layout = ({ children }) => {
  const location = useLocation();

  const noNavPages = ["/", "/login", "/register"];
  const hideNav =
    noNavPages.includes(location.pathname) ||
    location.pathname.startsWith("/pet/") ||
    location.pathname.startsWith("/chat/");

  return (
    <>
      {children}
      {!hideNav && <BottomNav />}
    </>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Layout>
          <Routes>
            {/* Splash must be ROOT */}
            <Route path="/" element={<SplashScreen />} />

            {/* Auth */}
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/register" element={<RegisterScreen />} />

            {/* Main */}
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/pet/:id" element={<PetDetailScreen />} />
            <Route path="/create-listing" element={<CreateListingScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="/favorites" element={<FavoritesScreen />} />
            <Route path="/messages" element={<MessagesScreen />} />
            <Route path="/chat/:id" element={<ChatScreen />} />
            <Route path="/channels" element={<ChannelsScreen />} />
            <Route path="/doctor" element={<DoctorScreen />} />
            <Route path="/pet-services" element={<PetServicesScreen />} />
            <Route path="/settings" element={<SettingsScreen />} />
            <Route path="/settings/account" element={<AccountSettings />} />
            <Route path="/settings/security" element={<SecuritySettings />} />
            <Route path="/settings/app" element={<AppSettings />} />
            <Route path="/settings/legal" element={<LegalSettings />} />
            <Route path="/settings/help" element={<HelpSupport />} />
            <Route path="/notifications" element={<NotificationsScreen />} />
            <Route path="/channels/upload" element={<UploadReelScreen />} />

                        {/* Channels deep routes */}
            <Route
              path="/channels/:channelId/reel/:reelId"
              element={<ReelViewerScreen />}
            />
            <Route
              path="/channels/:channelId/upload"
              element={<UploadReelScreen />}
            />
            <Route
              path="/channels/:channelId"
              element={<ChannelProfileScreen />}
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>

      <Toaster />
    </div>
  );
}

export default App;
