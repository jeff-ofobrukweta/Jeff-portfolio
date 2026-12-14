import { useState } from "react";
import type { ProjectImage } from "../types";

// Image paths are relative to public/, so the site also works under a sub-path (GitHub Pages)
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export default function Gallery({ images }: { images: ProjectImage[] }) {
  const [active, setActive] = useState(0);
  const [changed, setChanged] = useState(false);
  const current = images[active];
  return (
    <figure className="shot">
      {/* key forces a fresh element so the fade-in runs on every swap */}
      <img key={current.src} className={changed ? "swap" : undefined} src={asset(current.src)} alt={current.alt} loading="lazy" />
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-pressed={i === active}
              aria-label={`Show ${img.alt}`}
              onClick={() => {
                setActive(i);
                setChanged(true);
              }}
            >
              <img src={asset(img.src)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
