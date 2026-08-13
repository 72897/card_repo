import React from "react";
import { FaRegStar, FaStar } from "react-icons/fa";

const Stars = ({ rating }) => (
  <div role="img" aria-label={`${rating} out of 5 stars`} className="flex justify-center gap-1 text-amber-500">
    {[1, 2, 3, 4, 5].map((n) => (n <= rating ? <FaStar key={n} /> : <FaRegStar key={n} />))}
  </div>
);

export default Stars;
