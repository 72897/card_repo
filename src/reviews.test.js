import { expect, test } from "vitest";
import { average, loadReviews, makeReview, saveReviews } from "./reviews";

test("a review needs a name, a text and 1 to 5 stars", () => {
  expect(makeReview({ name: " ", text: "x", rating: 5 }).error).toMatch(/name/);
  expect(makeReview({ name: "A", text: "x", rating: 6 }).error).toMatch(/stars/);
  const { review } = makeReview({ name: " Asha ", text: " Good ", rating: "4" });
  expect(review).toMatchObject({ name: "Asha", text: "Good", rating: 4, job: "Customer", mine: true });
});
test("names cannot change the picture address", () => {
  const { review } = makeReview({ name: "a&size=1", text: "x", rating: 1 });
  expect(new URL(review.image).searchParams.get("name")).toBe("a&size=1");
});
test("average rating", () => {
  expect(average([{ rating: 5 }, { rating: 4 }])).toBe(4.5);
  expect(average([])).toBe(0);
});
test("damaged storage does not break the page", () => {
  const box = { value: "{oops", getItem: () => box.value, setItem: (_, v) => (box.value = v) };
  expect(loadReviews(box)).toEqual([]);
  saveReviews([{ id: 1 }], box);
  expect(loadReviews(box)).toEqual([{ id: 1 }]);
});
