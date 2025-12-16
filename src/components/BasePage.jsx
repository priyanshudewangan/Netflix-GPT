import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom"
import TrendingRow from "./TrendingRow"

const BasePage = () => {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/login");
  }

  return (
    <div className='relative w-full h-screen text-white'>
        <Header />
        <img className='brightness-35 z-0 w-full h-7/8 object-cover' src ="https://assets.nflxext.com/ffe/siteui/vlv3/a92a67ee-cd07-46a8-8354-c431a96a97b0/web/IN-en-20251103-TRIFECTA-perspective_8a65e995-9926-414c-83c5-f7cc9af10871_large.jpg"></img>
        <div className='text-center absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2'>
            <h1 className='text-center text-5xl max-w-[500px] font-bold text-white'>Unlimited movies, shows, and more</h1>
            <p className='pt-7'>Starts at ₹149. Cancel at any time.</p>
            <p className='pt-7'>Ready to watch? Enter your email to create or restart your membership.</p>
            <div className='flex gap-2 justify-center m-3'>
            <input className='min-w-[300px] p-2 rounded-sm bg-gray-500 opacity-80' placeholder='Email adress'></input>
            <button onClick={handleClick} className='cursor-pointer rounded-sm bg-red-600 p-3'>Get started</button>
            </div>
        </div>
        <div className="bg-black py-10">
          <TrendingRow/>
        </div>
        <Footer/>
    </div>

  )
}

export default BasePage