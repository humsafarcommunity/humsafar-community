import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// The YouTube carousel is several sections below the fold on the homepage.
// Keep it out of the critical mobile JavaScript and image-loading path until
// the visitor approaches it. The actual iframe still loads only on a tap.
const VideoCarousel = dynamic(() => import("./VideoCarousel"), {
  ssr: false,
  loading: () => null,
});

export default function DeferredVideoCarousel({ videos = [], eyebrow, title }) {
  const target = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!videos.length) return undefined;
    const node = target.current;
    if (!node) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setReady(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setReady(true);
        observer.disconnect();
      },
      { rootMargin: "400px 0px", threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [videos.length]);

  if (!videos.length) return null;

  return (
    <div ref={target} aria-label="Travel videos">
      {ready ? (
        <VideoCarousel videos={videos} eyebrow={eyebrow} title={title} />
      ) : (
        <section
          aria-label={title || "Travellers on the Move"}
          style={{ minHeight: 360, background: "#fff", padding: "40px 16px", textAlign: "center", boxSizing: "border-box" }}
        >
          <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", color: "#0e1117", margin: 0 }}>
            {title || "Travellers on the Move"}
          </h2>
          <p style={{ color: "#475569", marginTop: 12 }}>
            See Humsafar travellers exploring together.
          </p>
        </section>
      )}
    </div>
  );
}
