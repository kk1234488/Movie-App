import React, { useEffect } from "react";
import UseFetchDetails from "../hooks/UseFetchDetails";
import { IoClose } from "react-icons/io5";

const VideoPlay = ({ data, close, media_type }) => {
  const { data: videoData } = UseFetchDetails(
    `/${media_type}/${data?.id}/videos`
  );

  useEffect(() => {
    if (videoData?.results?.length > 2) {
      console.log(videoData.results[2].key);
    }
  }, [videoData]);
  // Show Loader
  if (!videoData || !videoData.results || videoData.results.length === 0) {
    return (
      <section className="fixed bg-neutral-700 top-0 right-0 bottom-0 left-0 z-40 bg-opacity-50 flex justify-center items-center">
        <div className="bg-black p-6 rounded text-white">Loading videos...</div>
      </section>
    );
  }

  // ✅ pick first video (or whichever you want)
  const videoKey = videoData.results[0]?.key;

  return (
    <section className="fixed bg-neutral-700 top-0 right-0 bottom-0 left-0 z-40 bg-opacity-50 flex justify-center items-center">
      <div className="bg-black w-full max-h-[80vh] max-w-screen-lg aspect-video rounded relative">
        <button
          onClick={close}
          className="absolute -right-1 -top-6 text-3xl z-50"
        >
          <IoClose />
        </button>
        <iframe
          src={`https://www.youtube.com/embed/${videoKey}`}
          className="w-full h-full"
          allowFullScreen
        />
      </div>
    </section>
  );
};

export default VideoPlay;
