"use client";

import { useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/lib/data";

interface AvatarProps {
  src?: string;
  alt?: string;
  className?: string;
}

export default function Avatar({
  src = PROFILE.avatar,
  alt = PROFILE.name,
  className = "",
}: AvatarProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`w-16 h-16 sm:w-18 sm:h-18 rounded-full overflow-hidden border relative flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-[1.03] ${className}`}
      style={{
        borderColor: "var(--line)",
        backgroundColor: "var(--panel)",
      }}
    >
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          width={72}
          height={72}
          priority
          unoptimized
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span
          className="font-mono text-base font-medium tracking-wider select-none"
          style={{ color: "var(--accent)" }}
        >
          {PROFILE.initials}
        </span>
      )}
    </div>
  );
}
