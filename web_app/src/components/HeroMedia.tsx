"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const poster = "/media/hero/neurofocus-hero-poster.webp";

export function HeroMedia() {
  const [shouldPlay, setShouldPlay] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePlayback = () => setShouldPlay(!motionPreference.matches);

    updatePlayback();
    motionPreference.addEventListener("change", updatePlayback);

    return () => motionPreference.removeEventListener("change", updatePlayback);
  }, []);

  return (
    <>
      <Image
        src={poster}
        alt=""
        fill
        preload
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover object-[42%_center] md:object-center"
        aria-hidden="true"
      />
      {shouldPlay && (
        <video
          className="absolute inset-0 h-full w-full object-cover object-[42%_center] md:object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-label="Animated immersive field"
        >
          <source src="/media/hero/neurofocus-hero-desktop.webm" type="video/webm" />
          <source src="/media/hero/neurofocus-hero-desktop.mp4" type="video/mp4" />
        </video>
      )}
    </>
  );
}
