"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import darkLogo from "@/assets/cv-logo.png";
import lightLogo from "@/assets/cv-logo2.png";
import { cn } from "@/lib/utils";

type ThemeLogoProps = {
  size?: number;
  className?: string;
  priority?: boolean;
  zoom?: number;
};

export function ThemeLogo({ size = 44, className, priority = false, zoom = 1.18 }: ThemeLogoProps) {
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const update = () => setIsLightMode(media.matches);

    update();

    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }

    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  const activeLogo = isLightMode ? lightLogo : darkLogo;
  const activeMode = isLightMode ? "light" : "dark";

  return (
    <span className={cn("inline-flex overflow-hidden rounded-full", className)}>
      <Image
        src={activeLogo}
        alt={`CareerVista logo (${activeMode} mode)`}
        width={size}
        height={size}
        priority={priority}
        className="block object-cover object-center"
        style={{ transform: `scale(${zoom})` }}
      />
    </span>
  );
}