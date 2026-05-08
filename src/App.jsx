import React, { useEffect, useState } from "react";
import builtIn from "./data";
import { average, breakdown, filterReviews, loadReviews, saveReviews } from "./reviews";
import Breakdown from "./Components/Breakdown";
import ReviewForm from "./Components/ReviewForm";
import Testimonials from "./Components/Testimonials";

const App = () => {
  const [mine, setMine] = useState(() => loadReviews());
  useEffect(() => saveReviews(mine), [mine]);
  const reviews = [...mine, ...builtIn];
  const [filter, setFilter] = useState({ query: "", stars: 0 });
  const shown = filterReviews(reviews, filter);

  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-200 py-12 px-4 text-center">
      <h1 className="text-4xl font-bold">Our Testimonials</h1>
      <div className="bg-violet-400 h-[4px] w-24 mt-1"></div>
      <p className="mt-3 text-slate-600">
        {average(reviews).toFixed(1)} out of 5 from {reviews.length} reviews
      </p>
      <Breakdown rows={breakdown(reviews)} />
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <input
          type="search"
          aria-label="Search reviews"
          placeholder="Search reviews"
          value={filter.query}
          onChange={(event) => setFilter({ ...filter, query: event.target.value })}
          className="p-2 bg-white border border-slate-400 rounded-md"
        />
        <select
          aria-label="Stars"
          value={filter.stars}
          onChange={(event) => setFilter({ ...filter, stars: Number(event.target.value) })}
          className="p-2 bg-white border border-slate-400 rounded-md"
        >
          <option value={0}>All ratings</option>
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {n === 1 ? "star" : "stars"}</option>)}
        </select>
      </div>
      {shown.length > 0 ? (
        <Testimonials
          key={`${mine[0]?.id ?? "start"} ${filter.stars} ${filter.query}`}
          reviews={shown}
          onDelete={(id) => setMine((prev) => prev.filter((review) => review.id !== id))}
        />
      ) : (
        <p className="py-20" role="status">No review matches.</p>
      )}
      <ReviewForm reviews={reviews} onAdd={(review) => setMine((prev) => [review, ...prev])} />
    </main>
  );
};

export default App;
