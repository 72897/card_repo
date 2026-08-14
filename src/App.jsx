import React, { useEffect, useState } from "react";
import builtIn from "./data";
import { average, loadReviews, saveReviews } from "./reviews";
import ReviewForm from "./Components/ReviewForm";
import Testimonials from "./Components/Testimonials";

const App = () => {
  const [mine, setMine] = useState(() => loadReviews());
  useEffect(() => saveReviews(mine), [mine]);
  const reviews = [...mine, ...builtIn];

  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-200 py-12 px-4 text-center">
      <h1 className="text-4xl font-bold">Our Testimonials</h1>
      <div className="bg-violet-400 h-[4px] w-24 mt-1"></div>
      <p className="mt-3 text-slate-600">
        {average(reviews).toFixed(1)} out of 5 from {reviews.length} reviews
      </p>
      <Testimonials
        key={mine[0]?.id ?? "start"}
        reviews={reviews}
        onDelete={(id) => setMine((prev) => prev.filter((review) => review.id !== id))}
      />
      <ReviewForm onAdd={(review) => setMine((prev) => [review, ...prev])} />
    </main>
  );
};

export default App;
