import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice"
import moviesResuce from "./movieSlice"

const appStore = configureStore({
    reducer:{
        user: userReducer,
        movies: moviesResuce,
    },
});

export default appStore;