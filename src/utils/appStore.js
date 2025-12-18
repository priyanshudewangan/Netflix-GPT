import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice"
import moviesResuce from "./movieSlice"
import gptReducer from "./GptSlice"; //I can name it whatever I want...

const appStore = configureStore({
    reducer:{
        user: userReducer,
        movies: moviesResuce,
        gpt: gptReducer, 
    },
});

export default appStore;