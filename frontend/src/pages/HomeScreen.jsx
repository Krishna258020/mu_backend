
import { useEffect, useState } from "react";
import { getUserLocation } from "../utils/location";

import { useNavigate } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Bell,
  Heart,
  User,
  PlayCircle,
} from "lucide-react";

import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

import PetCard from "../components/PetCard";
import HomeHamburger from "../components/HomeHamburger";
import HomeBanner from "../components/HomeBanner";

import { mockPets, petCategories } from "../data/mockData";

/* ---------------- MOCK COMMUNITY REELS ---------------- */
const mockReels = [
  {
    id: "r1",
    thumbnail:
      "https://images.unsplash.com/photo-1558788353-f76d92427f16",
    username: "Pet Lover",
  },
  {
    id: "r2",
    thumbnail:
      "https://images.unsplash.com/photo-1507149833265-60c372daea22",
    username: "Doggo Hub",
  },
  {
    id: "r3",
    thumbnail:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    username: "Paws Daily",
  },
];

const HomeScreen = () => {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [favoritedPets, setFavoritedPets] = useState([]);

  /* ---------------- FAVORITES ---------------- */
  const handleFavorite = (petId) => {
    setFavoritedPets((prev) =>
      prev.includes(petId)
        ? prev.filter((id) => id !== petId)
        : [...prev, petId]
    );
  };
  const [location, setLocation] = useState({
    city: "Detecting...",
  });
    useEffect(() => {
      getUserLocation()
        .then((loc) => setLocation(loc))
        .catch(() =>
          setLocation({ city: "Select location" })
        );
    }, []);

  
  /* ---------------- FILTER PETS ---------------- */
  const filteredPets = mockPets.filter((pet) => {
    const matchesCategory =
      selectedCategory === "all" || pet.category === selectedCategory;
    const matchesSearch =
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f4f6f8] pb-28">
      {/* ================= TOP BAR ================= */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b">
        <div className="px-4 py-3 space-y-3">
          {/* Top Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <HomeHamburger />

              <div className="flex items-start gap-1">
                <MapPin className="w-4 h-4 text-emerald-600 mt-0.5" />
                <div>
                  <p className="text-[11px] text-gray-500">Location</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {location.city}
                  </p>

                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/favorites")}
              >
                <Heart className="w-5 h-5 text-gray-600" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/notifications")}
              >
                <Bell className="w-5 h-5 text-gray-600" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/profile")}
              >
                <User className="w-5 h-5 text-gray-600" />
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search pets, breeds, services"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-12 h-11 rounded-lg bg-gray-100 border border-gray-200 focus:ring-2 focus:ring-emerald-500"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2"
            >
              <SlidersHorizontal className="w-5 h-5 text-gray-500" />
            </Button>
          </div>
        </div>
      </div>

      {/* ================= HERO ================= */}
      <div className="px-4 pt-4">
        <HomeBanner />
      </div>

      {/* ================= COMMUNITY REELS ================= */}
      <div className="px-4 pt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-gray-900">
            From the Community
          </h2>
          <button
            onClick={() => navigate("/channels")}
            className="text-sm font-semibold text-emerald-600"
          >
            View all
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto scrollbar-hide">
          {mockReels.map((reel) => (
            <div
              key={reel.id}
              onClick={() =>
                navigate(`/channels/community/reel/${reel.id}`)
              }
              className="relative min-w-[130px] h-[210px] rounded-2xl overflow-hidden bg-black shadow-md cursor-pointer group"
            >
              <img
                src={reel.thumbnail}
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-center justify-center">
                <PlayCircle className="w-10 h-10 text-white opacity-90" />
              </div>
              <div className="absolute bottom-2 left-2 text-xs text-white font-medium">
                @{reel.username}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= CATEGORIES ================= */}
      <div className="px-4 pt-6">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {petCategories.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <Badge
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full cursor-pointer text-sm transition ${
                  active
                    ? "bg-emerald-500 text-white shadow"
                    : "bg-white border border-gray-300 text-gray-700"
                }`}
              >
                {category.name}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* ================= PET LIST ================= */}
      <div className="px-4 pt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-gray-900">
            {selectedCategory === "all"
              ? "Recommended for You"
              : petCategories.find((c) => c.id === selectedCategory)?.name}
          </h2>
          <span className="text-sm text-gray-500">
            {filteredPets.length} items
          </span>
        </div>

        {filteredPets.length ? (
          <div className="grid grid-cols-2 gap-4">
            {filteredPets.map((pet) => (
              <PetCard
                key={pet.id}
                pet={pet}
                onClick={() => navigate(`/pet/${pet.id}`)}
                onFavorite={handleFavorite}
                isFavorited={favoritedPets.includes(pet.id)}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-gray-500">
            No pets found
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;
