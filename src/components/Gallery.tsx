import { useState } from "react";
import type { ProjectImage } from "../types";

export default function Gallery({ images }: { images: ProjectImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active];
  return (
    <figure className="shot">
      <img src={current.src} alt={current.alt} loading="lazy" />
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-pressed={i === active}
              aria-label={`Show ${img.alt}`}
              onClick={() => setActive(i)}
            >
              <img src={img.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
