"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProjectCardIcon({ project, sizeClass = "w-24 h-24 md:w-28 md:h-28" }) {
  const [faviconFailed, setFaviconFailed] = useState(false);
  const useFavicon = project.favicon && !faviconFailed;

  return (
    <div className={`relative z-10 ${sizeClass} flex flex-shrink-0 items-center justify-center rounded-xl bg-white/95 p-2 shadow-md`}>
      {useFavicon ? (
        <Image
          src={project.favicon}
          alt=""
          width={112}
          height={112}
          unoptimized
          className="h-full w-full object-contain"
          onError={() => setFaviconFailed(true)}
        />
      ) : (
        <Image
          src={project.image}
          alt=""
          width={96}
          height={96}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
}
