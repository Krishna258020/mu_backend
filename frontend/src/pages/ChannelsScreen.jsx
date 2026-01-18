import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  MessageCircle,
  Share2,
  Play,
  Volume2,
  VolumeX,
  MoreVertical,
  BadgeCheck,
  Plus,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../components/ui/sheet";
import { Button } from "../components/ui/button";
import ReelCameraModal from "../components/ReelCameraModal";
import { useToast } from "../hooks/use-toast";

import { mockChannels } from "../data/channelsData";

const ChannelsScreen = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [liked, setLiked] = useState([]);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

  const videoRefs = useRef([]);
  const containerRef = useRef(null);

  const currentReel = mockChannels[currentIndex];
  const isLiked = liked.includes(currentReel?.id);

  /* ---------------- VIDEO CONTROL ---------------- */
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === currentIndex) {
        playing ? v.play().catch(() => {}) : v.pause();
        v.muted = muted;
      } else {
        v.pause();
      }
    });
  }, [currentIndex, playing, muted]);

  /* ---------------- SCROLL SNAP ---------------- */
  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;

    const index = Math.round(el.scrollTop / el.clientHeight);
    if (index !== currentIndex && mockChannels[index]) {
      setCurrentIndex(index);
      setPlaying(true);
    }
  };

  /* ---------------- ACTIONS ---------------- */
  const handleLike = () => {
    setLiked((p) =>
      p.includes(currentReel.id)
        ? p.filter((i) => i !== currentReel.id)
        : [...p, currentReel.id]
    );
  };

  const handleShare = async () => {
    try {
      await navigator.share({ url: window.location.href });
    } catch {
      await navigator.clipboard.writeText(window.location.href);
      toast({ title: "Link copied" });
    }
  };

  const format = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + "K" : n);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* ================= FEED ================= */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="h-full w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
      >
        {mockChannels.map((reel, index) => (
          <div
            key={reel.id}
            className="relative h-screen w-full snap-start flex items-center justify-center"
          >
            {/* VIDEO */}
            <video
              ref={(el) => (videoRefs.current[index] = el)}
              src={reel.videoUrl}
              className="w-full h-full object-cover"
              loop
              playsInline
              muted={muted}
              onClick={() => setPlaying(!playing)}
            />

            {/* PLAY ICON */}
            <AnimatePresence>
              {!playing && index === currentIndex && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <Play className="w-16 h-16 text-white fill-white" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* TOP BAR */}
            <div className="absolute top-4 left-4 right-4 flex justify-between z-20">
              <h1 className="text-white font-semibold">Channels</h1>
              <MoreVertical className="text-white" />
            </div>

            {/* USER INFO */}
            <div
              onClick={() => navigate(`/channels/${reel.userId}`)}
              className="absolute bottom-28 left-4 right-24 flex gap-3 items-center z-20 cursor-pointer"
            >
              <Avatar className="w-11 h-11 border border-white">
                <AvatarImage src={reel.userAvatar} />
                <AvatarFallback>{reel.userName[0]}</AvatarFallback>
              </Avatar>

              <div>
                <div className="flex items-center gap-1">
                  <span className="text-white font-semibold">
                    {reel.userName}
                  </span>
                  {reel.verified && (
                    <BadgeCheck className="w-4 h-4 text-blue-400" />
                  )}
                </div>
                <p className="text-white/80 text-sm line-clamp-2">
                  {reel.caption}
                </p>
              </div>
            </div>

            {/* RIGHT ACTIONS (MOVED UP) */}
            <div className="absolute bottom-[210px] right-3 z-20 flex flex-col gap-6">
              <Action
                icon={Heart}
                active={isLiked}
                label={format(reel.likes + (isLiked ? 1 : 0))}
                onClick={handleLike}
              />
              <Action
                icon={MessageCircle}
                label={format(reel.comments)}
                onClick={() => setCommentsOpen(true)}
              />
              <Action
                icon={Share2}
                label={format(reel.shares)}
                onClick={handleShare}
              />
              {/* SMALLER MUTE */}
              <Action
                icon={muted ? VolumeX : Volume2}
                compact
                onClick={() => setMuted(!muted)}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ================= FLOATING + (UPLOAD) ================= */}
      <button
        onClick={() => setCameraOpen(true)}
        className="fixed bottom-[120px] right-4 z-30
                   w-14 h-14 rounded-full
                   bg-emerald-500 shadow-2xl
                   flex items-center justify-center
                   active:scale-95 transition"
      >
        <Plus className="w-7 h-7 text-white" />
      </button>

      {/* ================= CAMERA MODAL ================= */}
      <ReelCameraModal
        open={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onUpload={(file) => {
          toast({ title: "Reel uploaded (mock)" });
          setCameraOpen(false);
        }}
      />

      {/* ================= COMMENTS ================= */}
      <Sheet open={commentsOpen} onOpenChange={setCommentsOpen}>
        <SheetContent side="bottom" className="h-[60%] rounded-t-2xl">
          <SheetHeader>
            <SheetTitle>Comments</SheetTitle>
          </SheetHeader>

          <div className="mt-4 text-sm text-gray-500">
            No comments yet.
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 bg-white">
            <input
              placeholder="Add a comment..."
              className="w-full border rounded-full px-4 py-2 text-sm"
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

/* ================= ACTION BUTTON ================= */
const Action = ({ icon: Icon, label, onClick, active, compact }) => (
  <motion.button
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className="flex flex-col items-center gap-1"
  >
    <div
      className={`bg-black/40 rounded-full ${
        compact ? "p-2" : "p-3"
      }`}
    >
      <Icon
        className={`${
          compact ? "w-5 h-5" : "w-7 h-7"
        } ${active ? "text-red-500 fill-red-500" : "text-white"}`}
      />
    </div>
    {label && <span className="text-white text-xs">{label}</span>}
  </motion.button>
);

export default ChannelsScreen;
