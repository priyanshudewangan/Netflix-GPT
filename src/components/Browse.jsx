import React from 'react'
import Header from './Header'
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import useNowPlayingMovies from "../Hooks/useNowPlayingMovies"
import MainContainer from "../components/MainContainer"
import SecondaryContainer from "../components/SecondaryContainer"

//Fixing /browse (protect it)
const Browse = () => {

  //putting the api call in new Hook called useNowPlayingMovies.jsx

  useNowPlayingMovies();

  const user = useSelector((store) => store.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user]);

  if (!user) return null;
  return (
    <div>
      <div>
        <Header />
        <MainContainer/>
        <SecondaryContainer/>
      </div>
    </div>
  )
}

export default Browse