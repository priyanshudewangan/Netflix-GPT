import React from 'react'
import Header from './Header'
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import useNowPlayingMovies from "../Hooks/useNowPlayingMovies"
import MainContainer from "../components/MainContainer"
import SecondaryContainer from "../components/SecondaryContainer"
import usePopular from '../Hooks/usePopular';
import useUpcomingMovies from '../Hooks/useUpcomingMovies';
import useTopRated from '../Hooks/useTopRated';
import useTV from '../Hooks/useTV';
import GptSearch from './GptSearch';

//Fixing /browse (protect it)
const Browse = () => {

  const showGPTSearchView = useSelector((store) => store.gpt.showGptSearch);

  //putting the api call in new Hook called useNowPlayingMovies.jsx

  useNowPlayingMovies();
  usePopular();
  useUpcomingMovies();
  useTopRated();
  useTV();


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
        {showGPTSearchView ?

          <GptSearch />
          :
          <>
            <MainContainer />
            <SecondaryContainer />

          </>
        }

      </div>
    </div>
  )
}

export default Browse