import React from 'react'
import GptMovieSuggestions from './gpt/gptMovieSuggestions'
import GptSearchBar from './gpt/gptSearchBar'

const GptSearch = () => {
  return (
    <div className="pt-[8%] bg-black min-h-screen">
        <GptSearchBar/>
        <GptMovieSuggestions />
        
    </div>
  )
}

export default GptSearch