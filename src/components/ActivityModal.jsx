import { useEffect, useRef, useState } from "react";

export default function ActivityModal({ activity, onClose }) {
  const [idx, setIdx] = useState(0);
  const dialogRef = useRef(null);
  const lastActive = useRef(null);

  useEffect(() => {
    if (activity) setIdx(0);
  }, [activity]);

  useEffect(() => {
    if (!activity) return;
    lastActive.current = document.activeElement;
    const node = dialogRef.current;
    if (node) node.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (lastActive.current) lastActive.current.focus();
    };
  }, [activity, onClose]);

  if (!activity) return null;

  const images = activity.images?.length
    ? activity.images
    : ["/placeholder.jpg"];

  return (
    <div
      className="font-[lato] fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl overflow-y-auto bg-white shadow-2xl outline-none font-[lato] max-h-[90vh] "
        role="dialog"
        aria-modal="true"
        aria-labelledby="activity-title"
        tabIndex={-1}
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 pt-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-gray-100">
            <img
              src={images[idx]}
              alt={`${activity.title} image ${idx + 1} of ${images.length}`}
              className="h-full w-full object-cover"
            />

            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full shadow hover:bg-white"
            >
              ✕
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow hover:bg-white"
                  onClick={() =>
                    setIdx((idx - 1 + images.length) % images.length)
                  }
                  aria-label="Previous image"
                >
                  {"<"}
                </button>

                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow hover:bg-white"
                  onClick={() => setIdx((idx + 1) % images.length)}
                  aria-label="Next image"
                >
                  {">"}
                </button>

                <span
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-2 py-0.5 text-xs text-white"
                  aria-live="polite"
                >
                  {idx + 1}/{images.length}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="px-5 pb-6 pt-4 text-left">
          <span
            id="activity-title"
            className="font-[lato] text-2xl font-medium tracking-tight text-gray-900"
          >
            {activity.title}
          </span>

          <div className="mt-1">
            <span className="inline-flex font-normal rounded-md bg-violet-100 px-1 text-normal text-violet-800">
              You can do this event
            </span>
          </div>

          <p className="text-lg font-normal leading-6 text-gray-700">
            {activity.shortDescription}
          </p>

          <p className="text-lg font-light leading-6 text-gray-700">
            {activity.description}
          </p>
        </div>
      </div>
    </div>
  );
}
