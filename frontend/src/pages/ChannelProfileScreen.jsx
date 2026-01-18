import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Play, BadgeCheck } from "lucide-react";

import { mockProfiles } from "../data/channelsData";

const ChannelProfileScreen = () => {
  const { channelId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("reels");

  const profile = mockProfiles.find(p => p.id === channelId);

  if (!profile) {
    return <div className="p-6">Profile not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* ===== TOP CARD ===== */}
      <div className="bg-white shadow-sm rounded-b-2xl">
        <div className="px-4 pt-6 pb-5">
          <div className="flex items-center gap-4">
            <img
              src={profile.avatar}
              alt=""
              className="w-20 h-20 rounded-full object-cover border"
            />

            <div className="flex-1">
              <div className="flex items-center gap-1">
                <h1 className="text-lg font-bold">{profile.name}</h1>
                {profile.verified && (
                  <BadgeCheck className="w-4 h-4 text-blue-500" />
                )}
              </div>

              <p className="text-sm text-gray-500">@{profile.username}</p>

              <div className="flex gap-6 mt-3 text-sm">
                <Stat label="Reels" value={profile.reels.length} />
                <Stat label="Followers" value={format(profile.followers)} />
                <Stat label="Following" value={profile.following} />
              </div>
            </div>
          </div>

          {/* BIO */}
          <p className="mt-4 text-sm text-gray-700 leading-relaxed">
            {profile.bio}
          </p>

          {/* ACTIONS */}
          <div className="flex gap-3 mt-5">
            <button className="flex-1 bg-emerald-500 text-white py-2 rounded-xl font-medium">
              Follow
            </button>
            <button className="flex-1 border bg-white py-2 rounded-xl font-medium">
              Message
            </button>
          </div>
        </div>

        {/* ===== TABS ===== */}
        <div className="flex border-t">
          <Tab
            label="Reels"
            active={activeTab === "reels"}
            onClick={() => setActiveTab("reels")}
          />
          <Tab
            label="About"
            active={activeTab === "about"}
            onClick={() => setActiveTab("about")}
          />
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      {activeTab === "reels" && (
        <div className="px-4 mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
          {profile.reels.map(reel => (
            <div
              key={reel.id}
              onClick={() =>
                navigate(`/channels/${profile.id}/reel/${reel.id}`)
              }
              className="bg-white rounded-xl overflow-hidden shadow-sm cursor-pointer"
            >
              <div className="relative aspect-[9/16] bg-gray-200">
                <img
                  src={reel.thumbnail}
                  alt=""
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "/assets/reel-placeholder.jpg";
                  }}
                />

                <div className="absolute inset-0 bg-black/10" />

                <Play className="absolute top-2 right-2 w-5 h-5 text-white" />

                <span className="absolute bottom-2 left-2 text-white text-xs bg-black/60 px-2 py-0.5 rounded-full">
                  {format(reel.views)} views
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "about" && (
        <div className="p-4 text-sm text-gray-700">
          <p>
            This profile shares pet adoption reels, verified doctor content,
            and useful care tips for pet owners.
          </p>
        </div>
      )}
    </div>
  );
};

/* ===== SMALL COMPONENTS ===== */

const Stat = ({ label, value }) => (
  <div>
    <p className="font-semibold">{value}</p>
    <p className="text-gray-500 text-xs">{label}</p>
  </div>
);

const Tab = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 py-3 text-sm font-medium ${
      active
        ? "border-b-2 border-emerald-500 text-emerald-600"
        : "text-gray-500"
    }`}
  >
    {label}
  </button>
);

const format = (num) =>
  num >= 1000 ? (num / 1000).toFixed(1) + "K" : num;

export default ChannelProfileScreen;
