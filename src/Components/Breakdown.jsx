import React from "react";

const Breakdown = ({ rows }) => (
  <ul className="mt-4 w-full max-w-[320px] text-sm" aria-label="Ratings">
    {rows.map(({ stars, count, percent }) => (
      <li key={stars} className="flex items-center gap-3 py-0.5">
        <span className="w-12 text-right">{stars} {stars === 1 ? "star" : "stars"}</span>
        <span className="grow h-2 rounded-full bg-white overflow-hidden">
          <span className="block h-full bg-violet-500" style={{ width: `${percent}%` }} />
        </span>
        <span className="w-6 text-right">{count}</span>
      </li>
    ))}
  </ul>
);

export default Breakdown;
