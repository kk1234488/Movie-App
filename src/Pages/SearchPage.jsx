import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Cards from "../Components/Cards";

const SearchPage = () => {
  const location = useLocation();
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const query = location.search?.slice(3) || "";

  const fetchData = async () => {
    try {
      const res = await axios.get(`search/multi`, {
        params: {
          query: query,
          page: 1,
        },
      });

      setData(res.data.results || []); // ✅ reset instead of append
    } catch (error) {
      console.error("error", error);
    }
  };

  useEffect(() => {
    if (query) {
      fetchData();
    }
  }, [query]);

  return (
    <div className="pt-16">
      <div className="lg:hidden">
        <input
          type="text"
          placeholder="Search here..."
          className="bg-transparent px-4 w-full py-1 outline-none border-b-2 border-transparent hover:border-blue-500 focus:border-blue-500 transition-all duration-300"
          onChange={(e) => navigate(`/search?q=${e.target.value.trim()}`)}
        />
      </div>

      <div className="container mx-auto">
        <h1 className="capitalize text-xl lg:text-3xl font-semibold my-2">
          Search Results for {decodeURIComponent(query)}
        </h1>
        <div className="grid mx-10 md:grid-cols-2 grid-cols-1 lg:grid-cols-5 gap-5">
          {data.length > 0 ? (
            data.map((searchData, index) => (
              <Cards
                data={searchData}
                key={searchData.id + "searchSection" + index}
                mediaType={searchData.media_type}
              />
            ))
          ) : (
            <p className="text-neutral-400">No results found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
