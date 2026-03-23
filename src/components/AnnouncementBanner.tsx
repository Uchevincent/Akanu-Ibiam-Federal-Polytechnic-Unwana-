import React from "react";
import { ICONS } from "../constants";

interface AnnouncementBannerProps {
  message: string;
  onClose: () => void;
}

export default function AnnouncementBanner({ message, onClose }: AnnouncementBannerProps) {
  return (
    <div className="bg-blue-600 text-white py-2 px-4 relative overflow-hidden">
      <div className="container mx-auto flex items-center justify-center gap-3 text-sm font-medium">
        <ICONS.Bell className="w-4 h-4 animate-bounce" />
        <p className="text-center">{message}</p>
        <button 
          onClick={onClose}
          className="absolute right-4 hover:bg-white/20 p-1 rounded-full transition-colors"
          aria-label="Close banner"
        >
          <ICONS.X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
