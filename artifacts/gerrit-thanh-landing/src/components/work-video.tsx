import { useEffect, useRef, type FC } from 'react';

type Props = { src: string; poster: string; label: string; ratio: string };

// A short silent demo film that loops, like a moving screenshot.
// It only plays while it is on screen. With reduced motion it stays still
// on the poster and shows controls, so the visitor decides.
export const WorkVideo: FC<Props> = ({ src, poster, label, ratio }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.controls = true;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video || video.controls) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <video
      ref={ref}
      className="work-video"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      title="Click to pause or play"
      onClick={toggle}
      style={{ aspectRatio: ratio }}
    />
  );
};
