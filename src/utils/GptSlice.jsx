import { createSlice } from "@reduxjs/toolkit";

const GptSlice = createSlice({
    name: "gpt",
    initialState: {
        showGptSearch: false,
        movies: null,
    },
    reducers: {
        toggleGptSearchView: (state) => {
            state.showGptSearch = !state.showGptSearch;
        },
        addGptMovies: (state, action) => {
            state.movies = action.payload;
        },
        clearGptMovies: (state) => {
            state.movies = null;
        }
    },
})

export const { toggleGptSearchView, addGptMovies, clearGptMovies} = GptSlice.actions

export default GptSlice.reducer