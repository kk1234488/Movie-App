import React, { useRef } from "react";
import Cards from "./Cards";
import { IoArrowForward, IoArrowBack } from "react-icons/io5";

const HorizontalScrollCard = ({ data = [], heading, media_type }) => {
  const containerRef = useRef();
  const handleNext = () => {
    containerRef.current.scrollLeft += 300;
  };

  const handlePrev = () => {
    containerRef.current.scrollLeft -= 300;
  };

  return (
    <div>
      <div className=" w-full px-10 my-10">
        <h2 className="text-xl container lg:text-3xl ml-10 font-bold mb-5">
          {heading}
        </h2>
        <div
          ref={containerRef}
          className="flex gap-5 overflow-x-auto overflow-y-hidden px-5 scrollbar-hide scroll-smooth transition-all"
        >
          {data.map((data, index) => (
            <Cards
              key={data.id + "heading" + index}
              data={data}
              media_type={media_type}
            />
          ))}
        </div>
        <div className=" hidden relative bottom-56 lg:flex justify-between h-full w-full items-center">
          <button className="bg-pink-700 p-2 rounded-full text-2xl z-10 hover:scale-110 transition-all duration-300">
            <IoArrowBack onClick={handlePrev} size={20} />
          </button>
          <button className="bg-pink-700 p-2 text-2xl z-10 hover:scale-110 transition-all duration-300 rounded-full">
            <IoArrowForward onClick={handleNext} size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HorizontalScrollCard;
