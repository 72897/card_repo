import React from "react";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import Stars from "./Stars";

const Card = ({ review }) => (
  <div className="flex flex-col items-center">
    <div className="absolute -top-16 left-6 w-[140px] h-[140px]">
      <div className="absolute inset-0 translate-x-2 -translate-y-1 bg-violet-500 rounded-full"></div>
      <img className="relative rounded-full w-full h-full object-cover" src={review.image} alt="" />
    </div>

    <h2 className="font-bold text-2xl capitalize mt-14 md:mt-0">{review.name}</h2>
    <p className="text-violet-700 uppercase text-sm mb-2">{review.job}</p>
    <Stars rating={review.rating} />

    <FaQuoteLeft className="text-violet-400 mt-5" />
    <p className="mt-4 text-slate-600 wrap-anywhere">{review.text}</p>
    <FaQuoteRight className="text-violet-400 mt-5" />
  </div>
);

export default Card;
