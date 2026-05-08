const KEY = "myReviews";
export const LIMITS = { name: 40, job: 40, text: 300 };

export function loadReviews(storage = localStorage) {
  try {
    const list = JSON.parse(storage.getItem(KEY));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export const saveReviews = (list, storage = localStorage) => storage.setItem(KEY, JSON.stringify(list));

/** Returns { review } for valid input and { error } otherwise. */
export function makeReview(input) {
  const [name, job, text] = ["name", "job", "text"].map((key) => (input[key] ?? "").trim().slice(0, LIMITS[key]));
  const rating = Number(input.rating);
  if (!name || !text) return { error: "Please enter your name and your review." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { error: "Please choose 1 to 5 stars." };
  return {
    review: {
      id: crypto.randomUUID(),
      name,
      job: job || "Customer",
      text,
      rating,
      mine: true,
      image: `https://ui-avatars.com/api/?${new URLSearchParams({ name, size: 256, background: "7c3aed", color: "fff" })}`,
    },
  };
}

export const average = (reviews) =>
  reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;

/** [{ stars: 5, count, percent }, ... { stars: 1 }] */
export function breakdown(reviews) {
  return [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((review) => review.rating === stars).length;
    return { stars, count, percent: reviews.length ? Math.round((count / reviews.length) * 100) : 0 };
  });
}

export function filterReviews(reviews, { query = "", stars = 0 }) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return reviews.filter((review) => {
    const text = `${review.name} ${review.job} ${review.text}`.toLowerCase();
    return (!stars || review.rating === stars) && words.every((word) => text.includes(word));
  });
}

const plain = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export const isDuplicate = (reviews, { name, text }) =>
  reviews.some((review) => plain(review.name) === plain(name) && plain(review.text) === plain(text));
