import { expect, test } from "vitest";
import * as rules from "./reviews";

const { average, loadReviews, makeReview, saveReviews } = rules;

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
test("ratings are counted per star", () => {
  const rows = rules.breakdown([{ rating: 5 }, { rating: 5 }, { rating: 2 }]);
  expect(rows[0]).toEqual({ stars: 5, count: 2, percent: 67 });
  expect(rows.map((row) => row.count)).toEqual([2, 0, 0, 1, 0]);
  expect(rules.breakdown([])[0].percent).toBe(0);
});
test("reviews can be filtered by words and stars", () => {
  const list = [
    { name: "Asha", job: "Doctor", text: "Quick help", rating: 5 },
    { name: "Ravi", job: "Teacher", text: "Slow help", rating: 3 },
  ];
  expect(rules.filterReviews(list, { query: "HELP doctor" })).toEqual([list[0]]);
  expect(rules.filterReviews(list, { stars: 3 })).toEqual([list[1]]);
  expect(rules.filterReviews(list, {})).toHaveLength(2);
  expect(rules.filterReviews(list, { query: "quick", stars: 3 })).toEqual([]);
});
test("the same review with other spacing or signs is a duplicate", () => {
  const list = [{ name: "Asha Rao", text: "Good work!" }];
  expect(rules.isDuplicate(list, { name: "asha  rao", text: "good work" })).toBe(true);
  expect(rules.isDuplicate(list, { name: "Ravi", text: "Good work!" })).toBe(false);
});
