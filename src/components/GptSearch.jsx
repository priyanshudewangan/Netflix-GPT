import React from 'react'
import GptSearchBar from './GPT/gptSearchBar'
import GptMovieSuggestions from './GPT/gptMovieSuggestions'

const GptSearch = () => {
  return (
    <div className="pt-[8%] bg-black min-h-screen">
        <GptSearchBar/>
        <GptMovieSuggestions />
        
    </div>
  )
}

export default GptSearch