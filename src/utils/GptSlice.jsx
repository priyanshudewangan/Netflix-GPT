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
    },
})

export const { toggleGptSearchView, addGptMovies } = GptSlice.actions

export default GptSlice.reducer