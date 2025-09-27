import React, { useState } from "react";
import { useParams } from "react-router-dom";
import UseFetchDetails from "../hooks/UseFetchDetails";
import Usefetch from "../hooks/Usefetch";
import { useSelector } from "react-redux";
import Divider from "../Components/Divider";
import moment from "moment";
import HorizontalScrollCard from "../Components/HorizontalScrollCard";
import VideoPlay from "../Components/VideoPlay";

const DetailsPage = () => {
  const params = useParams();
  const imageUrl = useSelector((state) => state.imageUrl);
  const { data } = UseFetchDetails(`/${params?.explore}/${params?.id}`);
  const { data: castData } = UseFetchDetails(
    `/${params?.explore}/${params?.id}/credits`
  );
  const { data: similarData } = Usefetch(
    `/${params?.explore}/${params?.id}/similar`
  );
  const { data: recommendationData } = Usefetch(
    `/${params?.explore}/${params?.id}/recommendations`
  );
  const [playVideo, setPlayVideo] = useState(false);
  const [playVideoId, setPlayVideoId] = useState("");

  const handlePlayVideo = (data) => {
    setPlayVideoId(data);
    setPlayVideo(true);
  };

  const duration = (data?.runtime / 60)?.toFixed(1)?.split(".");

  return (
    <div>
      <div className="w-full h-[280px] relative hidden lg:block">
        <div className="w-full h-full">
          <img
            src={imageUrl + data?.backdrop_path}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute w-full h-full top-0 bg-gradient-to-t from-neutral-900/90 to-transparent"></div>
      </div>
      <div className="contianer mx-auto px-3 py-16 lg:py-0 flex flex-col lg:flex-row gap-5 lg:gap-10">
        <div className="relative mx-auto lg:-mt-28 lg:mx-0 w-fit min-w-60">
          <img
            src={imageUrl + data?.poster_path}
            className="h-80 w-60 object-cover rounded"
          />
          <button
            onClick={() => handlePlayVideo(data)}
            className="bg-pink-700 my-3 px-20 py-4 font-semibold hover:scale-105 hover:-translate-y-2 transition-all duration-150 rounded-lg"
          >
            Play Now
          </button>
        </div>

        <div>
          <h2 className="text-2xl lg:text-4xl font-bold text-white">
            {data?.title || data?.name}
          </h2>
          <p className="text-neutral-400">{data?.tagline}</p>

          <Divider />

          <div className="flex items-center gap-3">
            <p>Rating : {Number(data?.vote_average).toFixed(1)}+</p>
            <span>|</span>
            <p>View : {Number(data?.vote_count)}</p>
            <span>|</span>
            <p>
              Duration : {duration[0]}h {duration[1]}m
            </p>
          </div>
          <Divider />
          <div className="flex items-center gap-3 my-3 text-center">
            <Divider />
            <p>Staus : {data?.status}</p>
            <span>|</span>
            <p>
              Release Date : {moment(data?.release_date).format("MMMM Do YYYY")}
            </p>
            <span>|</span>
            <p>Revenue : {Number(data?.revenue)}</p>
          </div>
          <Divider />
        </div>

        <div>
          <p>
            <span className="text-white">Director</span> :{" "}
            {castData?.crew?.find((person) => person.job === "Director")?.name}
          </p>

          <Divider />

          <h2 className="font-bold text-lg">Cast :</h2>
          <div className="grid w-screen grid-cols-[repeat(auto-fit,300px)] gap-5 my-4">
            {castData?.cast
              ?.filter((el) => el?.profile_path)
              .map((starCast, index) => {
                return (
                  <div key={index}>
                    <div>
                      <img
                        src={imageUrl + starCast?.profile_path}
                        className="w-24 h-24 object-cover rounded-full"
                      />
                    </div>
                    <p className="font-bold text-center text-sm text-neutral-400">
                      {starCast?.name}
                    </p>
                  </div>
                );
              })}
          </div>
        </div>
        <div>
          <HorizontalScrollCard
            data={similarData}
            heading={"similar " + params?.explore}
            media_type={params?.explore}
          />
          <HorizontalScrollCard
            data={recommendationData}
            heading={"Recommendation " + params?.explore}
            media_type={params?.explore}
          />
        </div>
        {playVideo && (
          <VideoPlay
            data={playVideoId}
            close={() => setPlayVideo(false)}
            media_type={params?.explore}
          />
        )}
      </div>
    </div>
  );
};

export default DetailsPage;
