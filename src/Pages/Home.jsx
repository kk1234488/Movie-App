import React, { useEffect, useState } from "react";
import BannerHome from "../Components/BannerHome";
import { useSelector } from "react-redux";
import HorizontalScrollCard from "../Components/HorizontalScrollCard";
import Usefetch from "../hooks/Usefetch";

const Home = () => {
  const trendingData = useSelector((state) => state.bannerData);
  const { data: nowPlayingData } = Usefetch("/movie/now_playing");
  const { data: topRated } = Usefetch("/movie/top_rated");
  const { data: upcoming } = Usefetch("/movie/upcoming");
  const { data: trendingTv } = Usefetch("/trending/tv/week");
  const { data: popular } = Usefetch("/tv/popular");

  return (
    <div className="w-full h-full ">
      <BannerHome />
      <HorizontalScrollCard data={trendingData} heading={"Trending"} />
      <HorizontalScrollCard
        data={nowPlayingData}
        heading={"Now Playing"}
        media_type={"movie"}
      />
      <HorizontalScrollCard
        data={topRated}
        heading={"Top Rated"}
        media_type={"movie"}
      />
      <HorizontalScrollCard
        data={upcoming}
        heading={"Up Coming"}
        media_type={"movie"}
      />
      <HorizontalScrollCard
        data={trendingTv}
        heading={"TV Shows"}
        media_type={"tv"}
      />
      <HorizontalScrollCard
        data={popular}
        heading={" Popular TV Shows"}
        media_type={"tv"}
      />
    </div>
  );
};

export default Home;
