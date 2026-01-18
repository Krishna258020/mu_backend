import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Settings,
  BadgeCheck,
  Star,
  Package,
  Edit,
  LogOut,
  Plus,
} from "lucide-react";

import ReelCameraModal from "../components/ReelCameraModal";

import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import PetCard from "../components/PetCard";
import { mockPets } from "../data/mockData";
import { useToast } from "../hooks/use-toast";

const ProfileScreen = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [cameraOpen, setCameraOpen] = useState(false);
  const [favoritedPets, setFavoritedPets] = useState([]);

  /* ---------------- MOCK USER ---------------- */
  const currentUser = {
    id: "u1",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    phone: "9876543210",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
    verified: true,
    premium: true,
    rating: 4.8,
    totalSales: 24,
  };

  /* ---------------- LISTINGS ---------------- */
  const myListings = mockPets.filter((pet) => pet.seller.id === "s1");

  /* ---------------- REELS ---------------- */
  const [myReels, setMyReels] = useState([
    {
      id: "r1",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      caption: "My first pet reel 🐶",
      likes: 42,
    },
  ]);

  const handleReelUpload = (file) => {
    if (!file) return;

    const newReel = {
      id: `r_${Date.now()}`,
      videoUrl: URL.createObjectURL(file),
      caption: "New reel",
      likes: 0,
    };

    setMyReels((prev) => [newReel, ...prev]);

    toast({
      title: "Reel Uploaded",
      description: "Your reel is live 🎉",
    });
  };

  const handleLogout = () => {
    localStorage.clear();
    toast({
      title: "Logged Out",
      description: "See you soon 👋",
    });
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* ---------------- HEADER ---------------- */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 pt-14 pb-24 px-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Profile</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/settings")}
            className="text-white hover:bg-white/20"
          >
            <Settings />
          </Button>
        </div>
      </div>

      {/* ---------------- PROFILE CARD ---------------- */}
      <div className="-mt-20 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex gap-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src={currentUser.avatar} />
              <AvatarFallback>
                {currentUser.name.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold">
                  {currentUser.name}
                </h2>
                {currentUser.verified && (
                  <BadgeCheck className="w-5 h-5 text-emerald-600" />
                )}
              </div>

              {currentUser.premium && (
                <Badge className="bg-orange-500 text-white text-xs mt-1">
                  Premium
                </Badge>
              )}

              <p className="text-sm text-gray-600 mt-1">
                {currentUser.email}
              </p>
              <p className="text-sm text-gray-600">
                {currentUser.phone}
              </p>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate("/edit-profile")}
            >
              <Edit />
            </Button>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t">
            <Stat label="Sales" value={currentUser.totalSales} />
            <Stat
              label="Rating"
              value={
                <span className="flex items-center gap-1 justify-center">
                  <Star className="w-4 h-4 text-orange-400 fill-current" />
                  {currentUser.rating}
                </span>
              }
            />
            <Stat label="Listings" value={myListings.length} />
          </div>
        </div>
      </div>

      {/* ---------------- TABS ---------------- */}
      <div className="px-4 mt-6">
        <Tabs defaultValue="reels">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="listings">Listings</TabsTrigger>
            <TabsTrigger value="sold">Sold</TabsTrigger>
            <TabsTrigger value="reels">Reels</TabsTrigger>
          </TabsList>

          {/* LISTINGS */}
          <TabsContent value="listings">
            {myListings.length ? (
              <div className="grid grid-cols-2 gap-4">
                {myListings.map((pet) => (
                  <PetCard
                    key={pet.id}
                    pet={pet}
                    onClick={(id) => navigate(`/pet/${id}`)}
                    onFavorite={() => {}}
                    isFavorited={favoritedPets.includes(pet.id)}
                  />
                ))}
              </div>
            ) : (
              <Empty icon={Package} text="No listings yet" />
            )}
          </TabsContent>

          {/* SOLD */}
          <TabsContent value="sold">
            <Empty icon={Package} text="No sold items yet" />
          </TabsContent>

          {/* REELS */}
          <TabsContent value="reels">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Your Reels</h3>
              <Button
                size="icon"
                className="bg-emerald-500 hover:bg-emerald-600 rounded-full"
                onClick={() => setCameraOpen(true)}
              >
                <Plus />
              </Button>
            </div>

            {myReels.length ? (
              <div className="grid grid-cols-3 gap-2">
                {myReels.map((reel) => (
                  <div
                    key={reel.id}
                    className="relative aspect-[9/16] rounded-xl overflow-hidden bg-black"
                  >
                    <video
                      src={reel.videoUrl}
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <Empty text="No reels uploaded yet" />
            )}
          </TabsContent>
        </Tabs>
      </div>



      {/* CAMERA MODAL */}
      <ReelCameraModal
        open={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onRecorded={(file) => {
          handleReelUpload(file);
          setCameraOpen(false);
        }}
      />
    </div>
  );
};

/* ---------------- SMALL COMPONENTS ---------------- */

const Stat = ({ label, value }) => (
  <div className="text-center">
    <p className="text-xl font-bold">{value}</p>
    <p className="text-xs text-gray-500">{label}</p>
  </div>
);

const Empty = ({ icon: Icon = Package, text }) => (
  <div className="text-center py-16">
    <Icon className="w-14 h-14 text-gray-300 mx-auto mb-4" />
    <p className="text-gray-500">{text}</p>
  </div>
);

export default ProfileScreen;
