import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { IoArrowForward, IoArrowBack } from "react-icons/io5";

const BannerHome = () => {
  const imageUrl = useSelector((state) => state.imageUrl);
  const bannerData = useSelector((state) => state.bannerData);
  const [currentImage, setCurrentImage] = useState(0);

  const handleNext = () => {
    setCurrentImage((prev) => (prev < bannerData.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setCurrentImage((prev) => (prev > 0 ? prev - 1 : bannerData.length - 1));
  };

  useEffect(() => {
    if (!bannerData.length) return;
    const interval = setInterval(handleNext, 3000);
    return () => clearInterval(interval);
  }, [bannerData, currentImage]);

  return (
    <section className="w-full h-full overflow-hidden">
      {/* Slider track */}
      <div
        className="flex min-h-full max-h-[95vh] transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentImage * 100}%)` }}
      >
        {bannerData.map((data, index) => (
          <div
            key={data.id + "bannerHome" + index}
            className="min-w-full min-h-[450px] lg:min-h-full relative group"
          >
            {/* Image */}
            <img
              src={imageUrl + data.backdrop_path}
              alt={data?.title || data?.name || "banner"}
              className="h-full w-full object-cover"
            />

            {/* Gradient overlay */}
            <div className="absolute top-0 w-full h-full bg-gradient-to-t from-neutral-900 to-transparent"></div>

            {/* Content */}
            <div className="container mx-5 absolute bottom-0 lg:bottom-32 max-w-md p-4">
              <h2 className="font-bold text-2xl lg:text-6xl text-white mb-2 lg:mb-5 drop-shadow-2xl">
                {data?.title || data?.name}
              </h2>
              <p className="line-clamp-2 lg:line-clamp-3 my-2">
                {data.overview}
              </p>
              <p>Rating : ⭐ {Number(data.vote_average).toFixed(1)}+</p>
              <button className="bg-gradient-to-r from-pink-700 to-pink-500 hover:bg-pink-800 hover:scale-110 transition-all duration-300 px-4 py-2 mt-4 rounded-lg">
                Play Now
              </button>
            </div>

            {/* Arrows */}
            <div className="absolute top-0 w-full h-full hidden items-center justify-between p-10 group-hover:lg:flex">
              <button
                onClick={handlePrev}
                className="hover:bg-pink-700 p-2 rounded text-2xl z-10 hover:scale-110 transition-all duration-300"
              >
                <IoArrowBack size={35} />
              </button>
              <button
                onClick={handleNext}
                className="hover:bg-pink-700 p-2 rounded text-2xl z-10 hover:scale-110 transition-all duration-300"
              >
                <IoArrowForward size={35} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BannerHome;
