import { useEffect } from "react";
import { X } from "lucide-react";

// turns a youtube watch / share url into a privacy-friendly embed url
const toEmbedUrl = (url) => {
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&rel=0` : url;
};

// full-screen youtube player, closed with escape / backdrop click
const VideoModal = ({ url, title = "Video", onClose }) => {
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 duration-200"
    >
      <button
        type="button"
        aria-label="Close video"
        onClick={onClose}
        className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
      >
        <X className="size-5" />
      </button>
      <div
        onClick={(event) => event.stopPropagation()}
        className="animate-in zoom-in-95 aspect-video w-full max-w-5xl overflow-hidden rounded-xl bg-black shadow-2xl duration-300"
      >
        <iframe
          src={toEmbedUrl(url)}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    </div>
  );
};

export default VideoModal;
