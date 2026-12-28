import React, { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from "react-icons/fi";
import Card from "./Card";

const DELAY = 5000;

const Testimonials = ({ reviews, onDelete }) => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);

  const current = Math.min(index, reviews.length - 1);
  const go = (step) => setIndex((current + step + reviews.length) % reviews.length);

  useEffect(() => {
    if (!playing || hovered) return;
    const timer = setTimeout(() => go(1), DELAY);
    return () => clearTimeout(timer);
  }, [playing, hovered, current, reviews.length]);

  function surprise() {
    // Never lands on the review that is already shown
    if (reviews.length > 1) go(1 + Math.floor(Math.random() * (reviews.length - 1)));
  }

  function onKeyDown(event) {
    if (event.key === "ArrowLeft") go(-1);
    if (event.key === "ArrowRight") go(1);
  }

  const review = reviews[current];
  const [copied, setCopied] = useState(null);

  async function copy() {
    const quote = `"${review.text}" (${review.name}, ${review.job})`;
    await navigator.clipboard.writeText(quote).then(() => setCopied(review.id), () => setCopied("failed"));
  }
  const arrow = "p-1 text-3xl text-violet-500 hover:text-violet-700 cursor-pointer";

  return (
    <section
      aria-label="Reviews"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-full max-w-[700px] bg-white flex flex-col items-center mt-24 p-10 transition duration-700 hover:shadow-xl"
    >
      <Card review={review} />
      {review.mine && (
        <button onClick={() => onDelete(review.id)} className="mt-3 text-sm underline text-red-700">
          Delete my review
        </button>
      )}

      <div className="flex mt-5 gap-3">
        <button onClick={() => go(-1)} aria-label="Previous review" className={arrow}><FiChevronLeft /></button>
        <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"} className={arrow}>
          {playing ? <FiPause /> : <FiPlay />}
        </button>
        <button onClick={() => go(1)} aria-label="Next review" className={arrow}><FiChevronRight /></button>
      </div>
      <p className="text-sm text-slate-500">{current + 1} of {reviews.length}</p>
      <button onClick={copy} className="mt-2 text-sm underline text-violet-700">
        {copied === "failed" ? "Your browser did not allow copying" : copied === review.id ? "Copied" : "Copy as quote"}
      </button>

      <button
        onClick={surprise}
        className="mt-4 bg-violet-600 hover:bg-violet-700 transition-all duration-200 cursor-pointer px-10 py-2 rounded-md font-bold text-white text-lg"
      >
        Surprise Me
      </button>
    </section>
  );
};

export default Testimonials;
