import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Cards from "../Components/Cards";

const ExplorePage = () => {
  const params = useParams();
  const [pageNo, setPageNo] = useState(1);
  const [data, setData] = useState([]);
  const [totalPageNo, setTotalPageNo] = useState(0);

  const fetchData = async () => {
    try {
      const res = await axios.get(`/discover/${params.explore}`, {
        params: { page: pageNo },
      });

      setData((prev) => [...prev, ...res.data.results]);
      setTotalPageNo(res.data.total_pages);
    } catch (error) {
      console.error("error", error);
    }
  };

  const handleScroll = () => {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 100
    ) {
      setPageNo((prev) => (prev < totalPageNo ? prev + 1 : prev));
    }
  };

  // fetch when pageNo changes
  useEffect(() => {
    fetchData();
  }, [pageNo]);

  // reset when explore param changes
  useEffect(() => {
    setPageNo(1);
    setData([]);
  }, [params.explore]);

  // scroll listener setup + cleanup
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="pt-16">
      <div className="lg:ml-28">
        <h1 className="capitalize text-xl lg:text-3xl font-semibold my-2">
          Popular {params.explore}
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {data.map((exploreData, index) => (
            <Cards
              data={exploreData}
              key={exploreData.id + index + "exploreSection"}
              mediaType={params.explore}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
