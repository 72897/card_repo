import React, { useState } from "react";
import { isDuplicate, LIMITS, makeReview } from "../reviews";

const field = "w-full mt-1 p-2 border border-slate-400 rounded-md font-normal";

const ReviewForm = ({ reviews, onAdd }) => {
  const [error, setError] = useState("");
  const [length, setLength] = useState(0);

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    let result = makeReview(Object.fromEntries(new FormData(form)));
    if (result.review && isDuplicate(reviews, result.review)) result = { error: "You have already added this review." };
    setError(result.error ?? "");
    if (result.review) {
      onAdd(result.review);
      form.reset();
      setLength(0);
    }
  }

  return (
    <form onSubmit={submit} className="w-full max-w-[700px] bg-white mt-8 p-8 text-left grid gap-4 sm:grid-cols-2 font-semibold">
      <h2 className="text-xl font-bold sm:col-span-2">Add your review</h2>
      <label>Name<input name="name" required maxLength={LIMITS.name} className={field} /></label>
      <label>Job (optional)<input name="job" maxLength={LIMITS.job} className={field} /></label>
      <label className="sm:col-span-2">
        Review
        <textarea
          name="text"
          required
          rows={3}
          maxLength={LIMITS.text}
          onChange={(event) => setLength(event.target.value.length)}
          className={field}
        />
        <span className="block text-right text-sm font-normal text-slate-500">{LIMITS.text - length} characters left</span>
      </label>
      <label>
        Rating
        <select name="rating" defaultValue="5" className={field}>
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {n === 1 ? "star" : "stars"}</option>)}
        </select>
      </label>
      <button className="self-end bg-violet-600 hover:bg-violet-700 text-white rounded-md p-2 cursor-pointer">Add review</button>
      {error && <p role="alert" className="sm:col-span-2 text-red-700">{error}</p>}
      <p className="sm:col-span-2 text-sm font-normal text-slate-500">Your review is kept in this browser only.</p>
    </form>
  );
};

export default ReviewForm;
