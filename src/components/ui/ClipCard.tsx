import React from "react";
import Image from "next/image";

interface ClipCardProps {
  clipTitle: string;
  creatorName: string;
  creatorAvatar: string;
  thumbnail: string;
  views: number;
  createdAt: string;
  category?: string;
}

export function ClipCard({
  clipTitle,
  creatorName,
  creatorAvatar,
  thumbnail,
  views,
  createdAt,
  category,
}: ClipCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 transition-all duration-300 hover:border-[#ff3a21]/50 hover:shadow-[0_0_30px_rgba(255,58,33,0.25)]">
      {/* Thumbnail */}
      <div className="relative h-32 w-full overflow-hidden bg-zinc-900">
        <Image
          src={thumbnail}
          alt={clipTitle}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />

        {/* Play icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-black/40">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ff3a21]/90">
            <svg className="h-6 w-6 fill-white" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Views badge */}
        <div className="absolute bottom-2 right-2 rounded-lg bg-black/70 px-2 py-1 backdrop-blur-sm">
          <p className="text-xs font-semibold text-white">
            {views > 1000 ? `${(views / 1000).toFixed(1)}K` : views} views
          </p>
        </div>

        {/* Category badge */}
        {category && (
          <div className="absolute left-2 top-2 rounded-lg bg-[#ff3a21]/90 px-2 py-1">
            <p className="text-xs font-bold text-white uppercase tracking-wider">
              {category}
            </p>
          </div>
        )}
      </div>

      {/* Info section */}
      <div className="p-4">
        {/* Title */}
        <h3 className="mb-2 line-clamp-2 text-sm font-semibold text-white">
          {clipTitle}
        </h3>

        {/* Creator info */}
        <div className="mb-3 flex items-center gap-2">
          <div className="relative h-6 w-6 overflow-hidden rounded-full border border-white/15 flex-shrink-0">
            <Image
              src={creatorAvatar}
              alt={creatorName}
              fill
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">
              {creatorName}
            </p>
            <p className="text-xs text-zinc-400">{createdAt}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
