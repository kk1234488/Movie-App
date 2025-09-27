import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import MobileNavigation from "./Components/MobileNavigation";
import axios from "axios";
import { useDispatch } from "react-redux";
import { SET_BANNER_DATA, SET_IMAGE_URL } from "./redux/reduxConstants/reduxConstants";

const App = () => {

  const dispatch = useDispatch()

  const fetchTrendingData = async()=>{
    try{
      const response = await axios.get(`/trending/all/week`)
      

      dispatch({
        type: SET_BANNER_DATA,
        payload: response.data.results
      })
      
    }catch(error){
      console.log("error",error);
      
    }
  }

  const fetchConfiguration = async () =>{
    try {
      const response = await axios.get('/configuration')
      
      dispatch({
        type: SET_IMAGE_URL,
        payload: response.data.images.secure_base_url+"original"
      })
      
    } catch (error) {
      
    }
  }

  useEffect(()=>{
    fetchTrendingData()
    fetchConfiguration()
  },[])

  return (
    <main className="pb-14 lg:pb-0 overflow-x-hidden">
      <Header />
      <div>
        <Outlet />
      </div>
      <Footer />
      <MobileNavigation/>
    </main>
  );
};

export default App;
